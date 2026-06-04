import { getNewsArticles } from "@/lib/integrations";
import { summarizeWithOpenAI } from "@/lib/openai";

type DigestItem = {
  title: string;
  source: string;
  date: string;
  url?: string;
  summary: string;
  opportunityScore: number;
  marketingImpact: string;
};

function fallbackImpact(title: string) {
  const lower = title.toLowerCase();
  if (/(battery|storage|bess|powerwall)/.test(lower)) {
    return "适合强化光伏+储能组合销售，突出备电、峰谷套利和自发自用收益。";
  }
  if (/(subsidy|tax|policy|incentive|rebate)/.test(lower)) {
    return "适合制作政策解释内容，吸引正在比较报价和补贴资格的高意向客户。";
  }
  if (/(blackout|outage|load)/.test(lower)) {
    return "适合面向弱电网市场强调停电影响、家庭备电和柴油机替代价值。";
  }
  return "适合做市场趋势内容，用新闻事件引出光伏系统、储能方案或渠道合作机会。";
}

function buildTikTokTopics(items: DigestItem[]) {
  const storage = items.find((item) => /(battery|storage|储能)/i.test(`${item.title} ${item.summary}`));
  const policy = items.find((item) => /(subsidy|tax|policy|incentive|补贴|政策)/i.test(`${item.title} ${item.summary}`));
  const outage = items.find((item) => /(blackout|outage|load|停电)/i.test(`${item.title} ${item.summary}`));

  return [
    {
      title: storage ? "为什么太阳能正在从卖电变成卖储能？" : "光伏客户最关心的不是组件，而是电费账单",
      reason: storage
        ? `基于新闻：${storage.title}。储能话题能直接连接家庭备电、电价上涨和系统升级。`
        : "适合用账单、峰谷电价和投资回报切入，容易吸引潜在买家评论咨询。",
    },
    {
      title: policy ? "太阳能补贴变化，买家现在该问哪 3 个问题？" : "如何用 60 秒解释太阳能是否值得安装？",
      reason: policy
        ? `基于新闻：${policy.title}。政策不确定性会带来高搜索需求，适合做解释型短视频。`
        : "解释型内容能降低采购门槛，适合跨境营销获客和销售跟进。",
    },
    {
      title: outage ? "停电时，太阳能电池到底能撑多久？" : "家庭储能和柴油发电机，谁更适合长期备电？",
      reason: outage
        ? `基于新闻：${outage.title}。停电影响具备强情绪驱动，容易转化为备电方案咨询。`
        : "对比类内容画面清晰，能自然突出安静、低维护和可接太阳能的卖点。",
    },
  ];
}

export async function generateDailyDigest() {
  const { provider, articles } = await getNewsArticles();
  const selected = articles.slice(0, 10);

  const items: DigestItem[] = [];

  for (const article of selected) {
    try {
      const ai = await summarizeWithOpenAI({
        title: article.title,
        source: article.source,
        content: article.summary,
      });

      items.push({
        title: article.title,
        source: article.source,
        date: article.date,
        url: article.url,
        summary: ai.summary,
        opportunityScore: Math.round(Number(ai.opportunityScore) || article.score),
        marketingImpact: ai.marketingImpact,
      });
    } catch {
      items.push({
        title: article.title,
        source: article.source,
        date: article.date,
        url: article.url,
        summary: article.summary.slice(0, 120),
        opportunityScore: article.score,
        marketingImpact: fallbackImpact(article.title),
      });
    }
  }

  return {
    provider,
    generatedAt: new Date().toISOString(),
    items,
    todayOpportunities: buildTikTokTopics(items),
  };
}
