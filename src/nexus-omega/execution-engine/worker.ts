import { ExecutionEngine, NXLInstruction, ExecutionContext } from './index';

const engine = new ExecutionEngine();

self.onmessage = async (e: MessageEvent) => {
    const { type, payload, id } = e.data;

    try {
        switch (type) {
            case 'LOAD_PROGRAM':
                engine.loadProgram(payload.program, payload.context);
                self.postMessage({ type: 'LOAD_ACK', id, payload: engine.getStatus() });
                break;

            case 'STEP':
                const hasNext = engine.step();
                self.postMessage({ type: 'STEP_ACK', id, payload: { hasNext, status: engine.getStatus() } });
                break;

            case 'EXECUTE_ALL':
                const result = await engine.executeAll(payload.program, payload.context);
                self.postMessage({ type: 'COMPLETE', id, payload: result });
                break;

            case 'GET_STATUS':
                self.postMessage({ type: 'STATUS_ACK', id, payload: engine.getStatus() });
                break;
                
            default:
                throw new Error(`Unknown worker command: ${type}`);
        }
    } catch (err: any) {
        self.postMessage({ type: 'ERROR', id, payload: err.message });
    }
};
