# AgentFlow - Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Build the Project
```bash
npm run build
```

### Step 3: Start the Server
```bash
npm run dev
```

You should see:
```
╔═══════════════════════════════════════════════════════╗
║              🤖 AgentFlow Platform 🤖                ║
║     Autonomous Multi-Agent Orchestration System      ║
║     Server running on http://localhost:3000          ║
╚═══════════════════════════════════════════════════════╝
```

### Step 4: Test It!
```bash
node test-workflow.js
```

## 🎯 What Just Happened?

1. **5 Agents Initialized**: Orchestrator, Research, Analysis, Validation, Execution
2. **Server Started**: REST API running on port 3000
3. **Workflows Executed**: Research and analysis workflows completed
4. **Results Validated**: Multi-layer validation passed

## 📊 Test Results

You should see:
```
✅ Server is running: AgentFlow
✅ Active agents: 5
✅ Workflow completed!
✅ Analysis completed!
🎉 All tests passed!
```

## 🔥 Try Your Own Workflow

### Example 1: Custom Research
```bash
curl -X POST http://localhost:3000/workflow/execute \
  -H "Content-Type: application/json" \
  -d '{
    "type": "research-analysis",
    "description": "Your research task",
    "input": {
      "query": "Your search query",
      "sources": ["web", "api"]
    }
  }'
```

### Example 2: Data Analysis
```bash
curl -X POST http://localhost:3000/workflow/execute \
  -H "Content-Type: application/json" \
  -d '{
    "type": "data-analysis",
    "description": "Analyze my data",
    "input": {
      "data": [{"key": "value"}],
      "analysisType": "statistical"
    }
  }'
```

### Example 3: Check Agent Status
```bash
curl http://localhost:3000/agents/status
```

## 🎪 What's Next?

1. **Read DEMO.md** - Detailed demo scenarios
2. **Read ARCHITECTURE.md** - System design deep dive
3. **Customize Agents** - Add your own agents and tools
4. **Create Workflows** - Build custom workflow templates
5. **Deploy** - Take it to production

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env file
PORT=3001
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Rebuild
npm run build
```

## 💡 Key Concepts

- **Orchestrator**: Breaks down tasks and delegates
- **Specialized Agents**: Handle specific work types
- **Tools**: Functions agents can call
- **Validation**: Ensures output quality
- **Workflows**: Repeatable task patterns

## 🎯 Success Criteria

✅ Server starts without errors
✅ All 5 agents show as "idle"
✅ Test workflows complete successfully
✅ Validation scores > 0.8
✅ Results returned in < 2 seconds

## 📚 Learn More

- **README.md** - Project overview
- **ARCHITECTURE.md** - Technical details
- **DEMO.md** - Demo scenarios
- **SUBMISSION.md** - Hackathon submission

---

**You're ready to build autonomous workflows! 🚀**
