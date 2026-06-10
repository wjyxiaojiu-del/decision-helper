require('dotenv').config();

const API_BASE = process.env.XIAOMI_API_BASE;
const API_KEY = process.env.XIAOMI_API_KEY;
const MODEL = process.env.XIAOMI_MODEL || 'Mistral-Small-3.1-24B-Instruct-2503';

const SYSTEM_PROMPT = `你是团队决策分析专家。请分析用户提交的决策，返回严格的JSON格式结果。

返回格式（不要返回任何非JSON内容）：
{
  "assumptions_analysis": [{"assumption": "假设内容", "risk": "高/中/低", "suggestion": "验证建议"}],
  "alternatives_comparison": [{"option": "方案名称", "pros": "优点", "cons": "缺点", "score": 80}],
  "risk_assessment": {"overall_risk": "高/中/低", "key_risks": ["风险1"], "mitigation": ["应对措施1"]},
  "quality_score": 75,
  "summary": "一句话总结"
}`;

async function analyzeDecision(title, description) {
  const userMessage = `决策标题: ${title}\n决策描述: ${description || '无'}`;
  const response = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.3,
      max_tokens: 2000
    })
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`LLM API error: ${response.status} - ${errText}`);
  }
  const data = await response.json();
  let content = data.choices[0].message.content;
  content = content.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  try {
    return JSON.parse(content);
  } catch (e) {
    console.error('JSON parse error:', e.message, content);
    return {
      assumptions_analysis: [],
      alternatives_comparison: [],
      risk_assessment: { overall_risk: '中', key_risks: ['AI分析结果解析失败'], mitigation: ['请重试'] },
      quality_score: 50,
      summary: 'AI分析结果格式异常，请重试'
    };
  }
}

module.exports = { analyzeDecision };
