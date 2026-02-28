const axios = require('axios');

async function testWorkflow() {
  console.log('🚀 Testing AgentFlow Workflow\n');

  try {
    // Test 1: Check server status
    console.log('1️⃣ Checking server status...');
    const statusResponse = await axios.get('http://localhost:3000/');
    console.log('✅ Server is running:', statusResponse.data.name);
    console.log('');

    // Test 2: Check agent status
    console.log('2️⃣ Checking agent status...');
    const agentsResponse = await axios.get('http://localhost:3000/agents/status');
    console.log('✅ Active agents:', Object.keys(agentsResponse.data).length);
    console.log('');

    // Test 3: Execute research workflow
    console.log('3️⃣ Executing research workflow...');
    const workflow = {
      type: 'research-analysis',
      description: 'Research AI agent platforms for Cortensor Hackathon',
      input: {
        query: 'AI agent orchestration platforms 2024',
        sources: ['web', 'api'],
        analysisType: 'competitive'
      }
    };

    const workflowResponse = await axios.post('http://localhost:3000/workflow/execute', workflow);
    console.log('✅ Workflow completed!');
    console.log('📊 Task ID:', workflowResponse.data.taskId);
    console.log('📊 Result:', JSON.stringify(workflowResponse.data.result, null, 2));
    console.log('');

    // Test 4: Execute analysis workflow
    console.log('4️⃣ Executing analysis workflow...');
    const analysisWorkflow = {
      type: 'data-analysis',
      description: 'Analyze user behavior patterns',
      input: {
        data: [
          { user: 'user1', action: 'login', timestamp: '2024-01-01' },
          { user: 'user2', action: 'purchase', timestamp: '2024-01-02' },
          { user: 'user1', action: 'logout', timestamp: '2024-01-03' }
        ],
        analysisType: 'behavioral'
      }
    };

    const analysisResponse = await axios.post('http://localhost:3000/workflow/execute', analysisWorkflow);
    console.log('✅ Analysis completed!');
    console.log('📊 Task ID:', analysisResponse.data.taskId);
    console.log('📊 Result:', JSON.stringify(analysisResponse.data.result, null, 2));
    console.log('');

    console.log('🎉 All tests passed! AgentFlow is working perfectly!\n');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testWorkflow();
