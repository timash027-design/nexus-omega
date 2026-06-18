import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import Holostage from "./Holostage";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex-1 flex items-center justify-center p-10 bg-black">
          <Holostage className="p-8 max-w-lg border-red-500/50 bg-red-500/5" allowModes={false}>
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="p-4 bg-red-500/20 rounded-full text-red-500">
                <AlertTriangle size={48} />
              </div>
              <div className="space-y-2">
                <h1 className="text-xl font-black text-white tracking-[0.2em] uppercase">Security_Intervention_Required</h1>
                <p className="text-xs text-red-400/80 font-mono leading-relaxed">
                  A critical exception was detected in the UI layer. Security protocols have engaged to prevent system-wide instability.
                </p>
              </div>
              
              <div className="w-full p-4 bg-black/40 rounded-xl border border-white/5 text-left">
                <div className="text-[9px] text-gray-500 uppercase font-black mb-1 tracking-widest">Exception_Report</div>
                <div className="text-[10px] text-gray-300 font-mono break-all opacity-70">
                  {this.state.error?.message || "Unknown internal error"}
                </div>
              </div>

              <button 
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 px-6 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/20 transition-all"
              >
                <RefreshCcw size={14} />
                Reboot_Interface
              </button>
            </div>
          </Holostage>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
