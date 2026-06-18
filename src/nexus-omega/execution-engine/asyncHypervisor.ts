import { NXLInstruction, ExecutionContext, ExecutionResult } from './index';

type WorkerCommand = 'LOAD_PROGRAM' | 'STEP' | 'EXECUTE_ALL' | 'GET_STATUS';

export class AsyncRuntimeHypervisor {
    private worker: Worker;
    private messageIdCounter = 0;
    private pendingRequests = new Map<number, { resolve: Function, reject: Function }>();

    constructor() {
        // Instantiate the web worker. Vite handles the ?worker suffix.
        this.worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
        
        this.worker.onmessage = (e: MessageEvent) => {
            const { type, payload, id } = e.data;
            if (this.pendingRequests.has(id)) {
                const { resolve, reject } = this.pendingRequests.get(id)!;
                if (type === 'ERROR') {
                    reject(new Error(payload));
                } else {
                    resolve(payload);
                }
                this.pendingRequests.delete(id);
            }
        };
    }

    private sendCommand<T>(type: WorkerCommand, payload?: any): Promise<T> {
        return new Promise((resolve, reject) => {
            const id = ++this.messageIdCounter;
            this.pendingRequests.set(id, { resolve, reject });
            this.worker.postMessage({ type, payload, id });
        });
    }

    public async loadProgram(program: NXLInstruction[], context: ExecutionContext): Promise<any> {
        return this.sendCommand('LOAD_PROGRAM', { program, context });
    }

    public async step(): Promise<{ hasNext: boolean, status: any }> {
        return this.sendCommand('STEP');
    }

    public async runInSandbox(program: NXLInstruction[], context: ExecutionContext): Promise<ExecutionResult> {
        return this.sendCommand<ExecutionResult>('EXECUTE_ALL', { program, context });
    }

    public async getStatus(): Promise<any> {
        return this.sendCommand('GET_STATUS');
    }

    public terminate() {
        this.worker.terminate();
    }
}
