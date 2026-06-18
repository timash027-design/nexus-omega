
import { Task, TaskStatus, ExecutionContext, Agent, MemoryFabricInterface } from '../types.js';
import crypto from 'crypto';

export class ExecutionEngine {
  private tasks: Map<string, Task> = new Map();
  private agents: Map<string, Agent> = new Map();

  constructor(private memory: MemoryFabricInterface, private sessionId: string) {}

  registerAgent(agent: Agent) {
    this.agents.set(agent.id, agent);
  }

  async runProject(goal: string): Promise<Task[]> {
    console.log(`[ExecutionEngine] Initializing project for goal: ${goal}`);
    
    // 1. Initial Planning Task
    const rootTask: Task = {
      id: crypto.randomUUID(),
      name: 'root-planning',
      status: 'PENDING',
      input: { query: goal },
      dependencies: [],
      metadata: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.tasks.set(rootTask.id, rootTask);
    await this.executeTask(rootTask.id);

    return Array.from(this.tasks.values());
  }

  private async executeTask(taskId: string) {
    const task = this.tasks.get(taskId);
    if (!task || task.status === 'COMPLETED' || task.status === 'RUNNING') return;

    // Check dependencies
    for (const depId of task.dependencies) {
      const dep = this.tasks.get(depId);
      if (!dep || dep.status !== 'COMPLETED') {
        console.warn(`[ExecutionEngine] Task ${taskId} waiting for ${depId}`);
        return;
      }
    }

    task.status = 'RUNNING';
    task.updatedAt = new Date().toISOString();

    try {
      // Logic to assign agent
      const agent = Array.from(this.agents.values())[0]; // Simple round robin/first for now
      if (!agent) throw new Error("NO_AVAILABLE_AGENTS");

      const context: ExecutionContext = {
        sessionId: this.sessionId,
        memory: this.memory,
        getTaskResult: (id) => this.tasks.get(id)?.output
      };

      const result = await agent.execute(task, context);
      
      if (result.success) {
        task.status = 'COMPLETED';
        task.output = result.output;
      } else {
        task.status = 'FAILED';
        task.error = result.error;
      }
    } catch (err: any) {
      task.status = 'FAILED';
      task.error = err.message;
    }

    task.updatedAt = new Date().toISOString();
    
    // Trigger downstream tasks
    this.checkNextTasks();
  }

  private checkNextTasks() {
    for (const task of this.tasks.values()) {
      if (task.status === 'PENDING') {
        this.executeTask(task.id);
      }
    }
  }

  getState() {
    return Array.from(this.tasks.values());
  }
}
