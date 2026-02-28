import axios from 'axios';

async function runAnalysisWorkflow() {
  console.log('📈 Starting Analysis Workflow Example\n');

  const workflow = {
    type: 'data-analysis',
    description: 'Analyze user behavior patterns',
    input: {
      data: [
        { user: 'user1', action: 'login', timestamp: '2024-01-01' },
        { user: 'user2', action: 'purchase', timestamp: '2024-01-02' },
        { user: 'user1', action: 'logout', timestamp: '2024-01-03' },
      ],
      analysisType: 'behavioral',
    },
  };

  try {
    const response = await axios.post('http://localhost:3000/workflow/execute', workflow);
    
    console.log('\n✅ Analysis completed successfully!\n');
    console.log('📊 Results:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error: any) {
    console.error('❌ Analysis failed:', error.message);
  }
}

if (require.main === module) {
  runAnalysisWorkflow();
}

export { runAnalysisWorkflow };
