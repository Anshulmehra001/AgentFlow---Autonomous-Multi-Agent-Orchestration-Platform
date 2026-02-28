import { Agent, AgentType, Task, TaskStatus, AgentMessage } from '../types';
import { EventEmitter } from 'events';
import { v4 as uuidv4 } from 'uuid';

export abstract class BaseAgent extends EventEmitter {
  protected agent: Agent;
  protected tools: Map<string, Function> = new Map();

  constructor(type: AgentType, name: string, capabilities: string[]) {
    super();
    this.agent = {
      id: uuidv4(),
      type,
      name,
      capabilities,
      status: 'idle',
    };
  }

  abstract execute(task: Task): Promise<any>;

  async processTask(task: Task): Promise<any> {
    try {
      this.agent.status = 'busy';
      this.agent.currentTask = task.id;
      
      this.emit('task:started', { agentId: this.agent.id, taskId: task.id });
      
      const result = await this.execute(task);
      
      this.agent.status = 'idle';
      this.agent.currentTask = undefined;
      
      this.emit('task:completed', { 
        agentId: this.agent.id, 
        taskId: task.id, 
        result 
      });
      
      return result;
    } catch (error) {
      this.agent.status = 'error';
      this.emit('task:failed', { 
        agentId: this.agent.id, 
        taskId: task.id, 
        error 
      });
      throw error;
    }
  }

  registerTool(name: string, handler: Function): void {
    this.tools.set(name, handler);
  }

  async callTool(name: string, params: any): Promise<any> {
    const tool = this.tools.get(name);
    if (!tool) {
      throw new Error(`Tool ${name} not found`);
    }
    
    this.emit('tool:called', { agentId: this.agent.id, tool: name, params });
    
    try {
      const result = await tool(params);
      this.emit('tool:success', { agentId: this.agent.id, tool: name, result });
      return result;
    } catch (error) {
      this.emit('tool:error', { agentId: this.agent.id, tool: name, error });
      throw error;
    }
  }

  sendMessage(to: string, type: AgentMessage['type'], payload: any): void {
    const message: AgentMessage = {
      from: this.agent.id,
      to,
      type,
      payload,
      timestamp: new Date(),
    };
    this.emit('message:sent', message);
  }

  getInfo(): Agent {
    return { ...this.agent };
  }

  canHandle(task: Task): boolean {
    return this.agent.capabilities.some(cap => 
      task.type.includes(cap) || task.description.toLowerCase().includes(cap)
    );
  }
}
