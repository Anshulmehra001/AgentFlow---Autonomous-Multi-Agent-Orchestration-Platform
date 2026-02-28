import { BaseAgent } from '../core/BaseAgent';
import { AgentType, Task } from '../types';

export class ExecutionAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.EXECUTION,
      'Execution Agent',
      ['execution', 'action', 'deployment', 'automation']
    );
    
    this.registerTools();
  }

  private registerTools(): void {
    this.registerTool('execute_command', this.executeCommand.bind(this));
    this.registerTool('write_file', this.writeFile.bind(this));
    this.registerTool('send_notification', this.sendNotification.bind(this));
    this.registerTool('trigger_webhook', this.triggerWebhook.bind(this));
  }

  async execute(task: Task): Promise<any> {
    console.log(`[Execution Agent] Executing: ${task.description}`);
    
    const { action, params } = task.input;
    
    let result;
    
    switch (action) {
      case 'command':
        result = await this.callTool('execute_command', params);
        break;
      case 'file':
        result = await this.callTool('write_file', params);
        break;
      case 'notification':
        result = await this.callTool('send_notification', params);
        break;
      case 'webhook':
        result = await this.callTool('trigger_webhook', params);
        break;
      default:
        throw new Error(`Unknown action: ${action}`);
    }
    
    return {
      action,
      result,
      status: 'completed',
      timestamp: new Date(),
    };
  }

  private async executeCommand(params: { command: string }): Promise<any> {
    console.log(`[Execution Agent] Executing command: ${params.command}`);
    
    // Simulate command execution
    return {
      command: params.command,
      output: 'Command executed successfully',
      exitCode: 0,
    };
  }

  private async writeFile(params: { path: string; content: string }): Promise<any> {
    console.log(`[Execution Agent] Writing file: ${params.path}`);
    
    return {
      path: params.path,
      size: params.content.length,
      status: 'written',
    };
  }

  private async sendNotification(params: { message: string; channel: string }): Promise<any> {
    console.log(`[Execution Agent] Sending notification: ${params.message}`);
    
    return {
      message: params.message,
      channel: params.channel,
      sent: true,
      timestamp: new Date(),
    };
  }

  private async triggerWebhook(params: { url: string; payload: any }): Promise<any> {
    console.log(`[Execution Agent] Triggering webhook: ${params.url}`);
    
    return {
      url: params.url,
      status: 'triggered',
      response: 'Webhook executed',
    };
  }
}
