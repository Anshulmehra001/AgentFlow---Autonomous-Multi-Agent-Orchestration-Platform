import { EventEmitter } from 'events';
import { BaseAgent } from './BaseAgent';
import { Task, AgentType } from '../types';
import { OrchestratorAgent } from '../agents/OrchestratorAgent';
import { ResearchAgent } from '../agents/ResearchAgent';
import { AnalysisAgent } from '../agents/AnalysisAgent';
import { ValidationAgent } from '../agents/ValidationAgent';
import { ExecutionAgent } from '../agents/ExecutionAgent';

export class AgentManager extends EventEmitter {
  private agents: Map<AgentType, BaseAgent[]> = new Map();
  private taskResults: Map<string, any> = new Map();

  constructor() {
    super();
    this.initializeAgents();
  }

  private initializeAgents(): void {
    // Initialize one orchestrator
    const orchestrator = new OrchestratorAgent();
    this.registerAgent(AgentType.ORCHESTRATOR, orchestrator);

    // Initialize specialized agents
    this.registerAgent(AgentType.RESEARCH, new ResearchAgent());
    this.registerAgent(AgentType.ANALYSIS, new AnalysisAgent());
    this.registerAgent(AgentType.VALIDATION, new ValidationAgent());
    this.registerAgent(AgentType.EXECUTION, new ExecutionAgent());

    // Set up event listeners
    this.setupEventListeners();
  }

  private registerAgent(type: AgentType, agent: BaseAgent): void {
    if (!this.agents.has(type)) {
      this.agents.set(type, []);
    }
    this.agents.get(type)!.push(agent);
    
    console.log(`[AgentManager] Registered ${type} agent`);
  }

  private setupEventListeners(): void {
    // Listen for delegation events from orchestrator
    this.agents.get(AgentType.ORCHESTRATOR)?.forEach(agent => {
      agent.on('delegate:task', (task: Task) => {
        this.handleDelegatedTask(task);
      });
    });

    // Listen for task completion from all agents
    this.agents.forEach((agentList) => {
      agentList.forEach(agent => {
        agent.on('task:completed', (event) => {
          this.taskResults.set(event.taskId, event.result);
          this.emit('task:completed', event);
        });

        agent.on('task:failed', (event) => {
          this.emit('task:failed', event);
        });

        agent.on('tool:called', (event) => {
          this.emit('tool:called', event);
        });
      });
    });
  }

  private async handleDelegatedTask(task: Task): Promise<void> {
    console.log(`[AgentManager] Handling delegated task: ${task.type}`);
    
    const agentType = this.mapTaskToAgentType(task.type);
    const agent = this.getAvailableAgent(agentType);
    
    if (!agent) {
      console.error(`[AgentManager] No available agent for type: ${agentType}`);
      return;
    }

    try {
      await agent.processTask(task);
    } catch (error) {
      console.error(`[AgentManager] Task execution failed:`, error);
    }
  }

  private mapTaskToAgentType(taskType: string): AgentType {
    if (taskType.includes('research')) return AgentType.RESEARCH;
    if (taskType.includes('analysis')) return AgentType.ANALYSIS;
    if (taskType.includes('validation')) return AgentType.VALIDATION;
    if (taskType.includes('execution')) return AgentType.EXECUTION;
    return AgentType.EXECUTION;
  }

  private getAvailableAgent(type: AgentType): BaseAgent | null {
    const agents = this.agents.get(type);
    if (!agents || agents.length === 0) return null;
    
    // Return first idle agent or first agent if all busy
    const idleAgent = agents.find(a => a.getInfo().status === 'idle');
    return idleAgent || agents[0];
  }

  async executeWorkflow(task: Task): Promise<any> {
    console.log(`[AgentManager] Starting workflow for task: ${task.description}`);
    
    const orchestrator = this.agents.get(AgentType.ORCHESTRATOR)?.[0];
    if (!orchestrator) {
      throw new Error('Orchestrator not available');
    }

    const result = await orchestrator.processTask(task);
    return result;
  }

  getAgentStatus(): any {
    const status: any = {};
    
    this.agents.forEach((agentList, type) => {
      status[type] = agentList.map(agent => agent.getInfo());
    });
    
    return status;
  }

  getTaskResult(taskId: string): any {
    return this.taskResults.get(taskId);
  }
}
