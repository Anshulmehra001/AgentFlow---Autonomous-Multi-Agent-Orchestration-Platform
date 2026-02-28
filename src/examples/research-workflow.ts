import axios from 'axios';

async function runResearchWorkflow() {
  console.log('🔬 Starting Research Workflow Example\n');

  const workflow = {
    type: 'research-analysis',
    description: 'Conduct market research on AI agent platforms',
    input: {
      query: 'AI agent orchestration platforms 2024',
      sources: ['web', 'api'],
      analysisType: 'competitive',
    },
  };

  try {
    const response = await axios.post('http://localhost:3000/workflow/execute', workflow);
    
    console.log('\n✅ Workflow completed successfully!\n');
    console.log('📊 Results:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error: any) {
    console.error('❌ Workflow failed:', error.message);
  }
}

// Run if executed directly
if (require.main === module) {
  runResearchWorkflow();
}

export { runResearchWorkflow };
