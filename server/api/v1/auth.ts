import { Router, Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { FieldValue } from "firebase-admin/firestore";
import { jobProcessor } from "../../services/jobProcessor.js";
import { db } from "../../db.js";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "AETERNUM_COGNITIVE_BOUND_SECRET_KEY_999";

// Custom type additions for authenticated requests
export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email: string;
    displayName: string;
    emailVerified: boolean;
  };
}

/**
 * Middleware: Verify and enforce JWT validation on protected endpoints
 */
export const requireAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "UNAUTHORIZED_ACCESS",
      message: "No authorization Bearer token supplied with request header."
    });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      displayName: decoded.displayName,
      emailVerified: decoded.emailVerified
    };
    next();
  } catch (err: any) {
    return res.status(401).json({
      error: "INVALID_CREDENTIALS",
      message: "Supplied JWT token is invalid, expired, or corrupted.",
      details: err.message
    });
  }
};

// 1. REGISTER PROFILE WITH EMAIL VERIFICATION
router.post("/register", async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    
    // Request Validation
    if (!email || !password || !name) {
      return res.status(400).json({
        error: "VALIDATION_FAILED",
        message: "Email address, Password cipher, and Display Identity Name are mandatory inputs."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Email template format is invalid." });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Password length must be at least 8 characters long." });
    }

    const normEmail = email.toLowerCase().trim();
    const existingSnap = await db.collection("authenticated_users").where("email", "==", normEmail).get();
    
    if (!existingSnap.empty) {
      return res.status(409).json({
        error: "CONFLICTING_IDENTITY",
        message: "Supplied email coordinates are already synchronized with an active identity matrix."
      });
    }

    // Hash Password securely with bcrypt
    const passwordHash = await bcrypt.hash(password, 10);

    // Generate Verification Token
    const verificationToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 Hours

    const userRef = db.collection("authenticated_users").doc();
    const uid = userRef.id;

    const authUserData = {
      uid,
      email: normEmail,
      displayName: name,
      passwordHash,
      emailVerified: false,
      emailVerificationToken: verificationToken,
      emailVerificationTokenExpires: verificationTokenExpires,
      resetPasswordToken: null,
      resetPasswordTokenExpires: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await userRef.set(authUserData);

    // Sync into the general users collection for broader app compatibility
    await db.collection("users").doc(uid).set({
      uid,
      email: normEmail,
      displayName: name,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    // Enqueue welcome_email background task
    await jobProcessor.queueJob("welcome_email", { email: normEmail, displayName: name });

    // Clean sensitive password properties before response
    const { passwordHash: _, ...cleanProfile } = authUserData;

    res.status(201).json({
      success: true,
      message: "User registered with pending verification loop. Enqueued welcome notification successfully.",
      user: cleanProfile,
      simulatedVerificationToken: verificationToken // Yield client helper so user can click to verify inside simulation
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 2. VERIFY REGISTERED EMAIL LINK
router.post("/verify-email", async (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Required token payload property is missing." });
    }

    const userSnap = await db
      .collection("authenticated_users")
      .where("emailVerificationToken", "==", token)
      .get();

    if (userSnap.empty) {
      return res.status(404).json({
        error: "TOKEN_INVALID",
        message: "No identity accounts matched the supplied verification token."
      });
    }

    const userDocRef = userSnap.docs[0].ref;
    const userData = userSnap.docs[0].data();

    // Verify token expiry
    if (userData.emailVerificationTokenExpires && new Date(userData.emailVerificationTokenExpires) < new Date()) {
      return res.status(410).json({
        error: "TOKEN_EXPIRED",
        message: "Supplied validation token has expired. Request registration retry."
      });
    }

    await userDocRef.update({
      emailVerified: true,
      emailVerificationToken: null,
      emailVerificationTokenExpires: null,
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: "Email verification successful! Active clearance unlocked for this matrix."
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 3. SECURE LOGIN USING BCRYPT
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Email coordinates and password credentials are required." });
    }

    const normEmail = email.toLowerCase().trim();
    const userSnap = await db.collection("authenticated_users").where("email", "==", normEmail).get();

    if (userSnap.empty) {
      return res.status(401).json({
        error: "AUTHENTICATION_FAILED",
        message: "No matching credentials registered on this sector node."
      });
    }

    const userDoc = userSnap.docs[0];
    const userData = userDoc.data();

    // Compare with bcrypt
    const match = await bcrypt.compare(password, userData.passwordHash);
    if (!match) {
      return res.status(401).json({
        error: "AUTHENTICATION_FAILED",
        message: "Supplied cipher password is incorrect."
      });
    }

    // Verify if email verification completed
    if (userData.emailVerified === false) {
      return res.status(403).json({
        error: "EMAIL_NOT_VERIFIED",
        message: "Clearance blocked. Complete your email verification phase first.",
        email: userData.email,
        emailVerificationToken: userData.emailVerificationToken // Provide helper simulation output so developers can verify immediately
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        uid: userData.uid,
        email: userData.email,
        displayName: userData.displayName,
        emailVerified: userData.emailVerified
      },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    const { passwordHash: _, ...cleanProfile } = userData;

    res.json({
      success: true,
      message: "Handshake approved. JWT session token generated.",
      token,
      user: cleanProfile
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 4. INITIATE SECURE PASSWORD RESET REQUEST
router.post("/forgot-password", async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Email coordinates required for pass reset request." });
    }

    const normEmail = email.toLowerCase().trim();
    const userSnap = await db.collection("authenticated_users").where("email", "==", normEmail).get();

    if (userSnap.empty) {
      return res.status(404).json({
        error: "IDENTITY_NOT_FOUND",
        message: "No active matrix accounts matched the supplied email coordinates."
      });
    }

    const userDocRef = userSnap.docs[0].ref;
    const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000).toISOString(); // 15 Min

    await userDocRef.update({
      resetPasswordToken: resetToken,
      resetPasswordTokenExpires: resetTokenExpires,
      updatedAt: new Date().toISOString()
    });

    const resetLink = `https://portal.nexus-sopi.gc.ca/auth/reset?token=${resetToken}`;

    // Queue password_reset notification background job!
    await jobProcessor.queueJob("password_reset", { email: normEmail, resetLink });

    res.json({
      success: true,
      message: "Restoration path successfully validated. Enqueued password reset simulation link.",
      simulatedResetToken: resetToken // Expose reset token to developer client for direct test simulations
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 5. SECURE SUBMISSION OF RESET PASSWORD
router.post("/reset-password", async (req: Request, res: Response) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "Token proof and newPassword cipher must both be provided." });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ error: "VALIDATION_FAILED", message: "New password must be at least 8 characters long." });
    }

    const userSnap = await db
      .collection("authenticated_users")
      .where("resetPasswordToken", "==", token)
      .get();

    if (userSnap.empty) {
      return res.status(404).json({
        error: "TOKEN_INVALID",
        message: "Provided password reset token is incorrect or expired."
      });
    }

    const userDocRef = userSnap.docs[0].ref;
    const userData = userSnap.docs[0].data();

    // Limit check
    if (userData.resetPasswordTokenExpires && new Date(userData.resetPasswordTokenExpires) < new Date()) {
      return res.status(410).json({
        error: "TOKEN_EXPIRED",
        message: "Password reset token has expired. Reset time window: 15 minutes."
      });
    }

    // Hashing path
    const secureHash = await bcrypt.hash(newPassword, 10);

    await userDocRef.update({
      passwordHash: secureHash,
      resetPasswordToken: null,
      resetPasswordTokenExpires: null,
      updatedAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: "Access cipher successfully rotated. Your authentication model has been updated."
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 6. RETRIEVE CURRENT USER PROFILE PAGE (PROTECTED ENDPOINT)
router.get("/profile", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION" });

    const userSnap = await db.collection("authenticated_users").doc(req.user.uid).get();
    if (!userSnap.exists) {
      return res.status(404).json({ error: "IDENTITY_NOT_FOUND", message: "Your registered authentication profile was not found." });
    }

    const userData = userSnap.data();
    const { passwordHash: _, ...cleanProfile } = userData;

    res.json({
      success: true,
      message: "Secure identity verified.",
      user: cleanProfile
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

// 7. UPDATE USER PROFILE FIELDS (PROTECTED ENDPOINT)
router.put("/profile", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { displayName, profileInfo } = req.body;
    if (!req.user) return res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION" });

    const userDocRef = db.collection("authenticated_users").doc(req.user.uid);
    const userDoc = await userDocRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: "IDENTITY_NOT_FOUND" });
    }

    const updatePayload: Record<string, any> = {
      updatedAt: new Date().toISOString()
    };

    if (displayName) {
      if (displayName.trim().length < 3) {
        return res.status(400).json({ error: "VALIDATION_FAILED", message: "DisplayName must be at least 3 characters." });
      }
      updatePayload.displayName = displayName;
    }

    if (profileInfo) {
      updatePayload.profileInfo = profileInfo;
    }

    await userDocRef.update(updatePayload);

    // Cascade update to 'users' public profile collection
    const usersPublicRef = db.collection("users").doc(req.user.uid);
    const publicUpdate: Record<string, any> = {
      updatedAt: FieldValue.serverTimestamp()
    };
    if (displayName) publicUpdate.displayName = displayName;
    if (profileInfo) publicUpdate.profileInfo = profileInfo;
    await usersPublicRef.set(publicUpdate, { merge: true });

    const updatedSnap = await userDocRef.get();
    const { passwordHash: _, ...cleanProfile } = updatedSnap.data();

    // Trigger background confirmation task (simulating custom telemetry log update)
    await jobProcessor.queueJob("custom", { event: "profile_updated", user: req.user.email });

    res.json({
      success: true,
      message: "Identity properties updated successfully.",
      user: cleanProfile
    });

  } catch (err: any) {
    res.status(500).json({ error: "INTERNAL_CORE_EXCEPTION", message: err.message });
  }
});

export default router;
