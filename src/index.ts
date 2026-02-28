import express from 'express';
import { AgentManager } from './core/AgentManager';
import { Task, TaskStatus } from './types';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Agent Manager
const agentManager = new AgentManager();

// Event logging
agentManager.on('task:completed', (event) => {
  console.log(`✅ Task completed: ${event.taskId}`);
});

agentManager.on('task:failed', (event) => {
  console.log(`❌ Task failed: ${event.taskId}`, event.error);
});

agentManager.on('tool:called', (event) => {
  console.log(`🔧 Tool called: ${event.tool} by ${event.agentId}`);
});

// API Routes

app.get('/', (req, res) => {
  res.json({
    name: 'AgentFlow',
    version: '1.0.0',
    description: 'Autonomous Multi-Agent Orchestration Platform',
    status: 'running',
  });
});

app.post('/workflow/execute', async (req, res) => {
  try {
    const { type, description, input } = req.body;

    const task: Task = {
      id: uuidv4(),
      type,
      description,
      status: TaskStatus.PENDING,
      input,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    console.log(`\n🚀 Starting workflow: ${description}\n`);

    const result = await agentManager.executeWorkflow(task);

    res.json({
      success: true,
      taskId: task.id,
      result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

app.get('/agents/status', (req, res) => {
  const status = agentManager.getAgentStatus();
  res.json(status);
});

app.get('/task/:taskId', (req, res) => {
  const { taskId } = req.params;
  const result = agentManager.getTaskResult(taskId);

  if (!result) {
    return res.status(404).json({
      success: false,
      error: 'Task not found',
    });
  }

  res.json({
    success: true,
    taskId,
    result,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║              🤖 AgentFlow Platform 🤖                ║
║                                                       ║
║     Autonomous Multi-Agent Orchestration System      ║
║                                                       ║
║     Server running on http://localhost:${PORT}       ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
  
  console.log('\n📊 Agent Status:');
  console.log(agentManager.getAgentStatus());
  console.log('\n✅ System ready to process workflows\n');
});

export { agentManager };
