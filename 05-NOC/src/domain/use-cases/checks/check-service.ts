export interface CheckServiceUseCase {
    execute(url: string): Promise<boolean>;
}


type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}
    
    public async execute(url: string): Promise<boolean> {
        try {
            const request = await fetch(url);
            if (!request.ok) {
                throw new Error(`Error: ${request.statusText}`);
            }
            this.successCallback();
            console.log(`${url} is up`);
            return true;
        } catch (error) {
            console.log(`${url} is down`);
            this.errorCallback(`${error}`);
            return false;
        }
    }
}
