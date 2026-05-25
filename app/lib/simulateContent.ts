import type {
  ContentType,
  Tone,
  ContentFormat,
  SocialPlatform,
  EmailType,
  AdPlatform,
  GeneratedContent,
} from "../types";
import { v4 as uuid } from "uuid";

const blogTemplates: Record<ContentFormat, (topic: string, tone: string) => string> = {
  listicle: (topic, tone) =>
    `# Top 10 Things You Need to Know About ${topic}\n\n` +
    `In this ${tone} guide, we break down the most important aspects of ${topic}.\n\n` +
    `## 1. Understanding the Basics\n\nEvery journey starts with understanding the fundamentals. ${topic} is no different.\n\n` +
    `## 2. Why It Matters in 2025\n\nThe landscape has shifted dramatically. Here's why ${topic} is more relevant than ever.\n\n` +
    `## 3. Common Mistakes to Avoid\n\nEven seasoned professionals fall into these traps.\n\n` +
    `## 4. Expert Tips for Success\n\nIndustry leaders share their top strategies for mastering ${topic}.\n\n` +
    `## 5. Tools and Resources\n\nThe right toolkit makes all the difference.\n\n` +
    `## 6. Case Studies\n\nReal-world examples that demonstrate the power of ${topic}.\n\n` +
    `## 7. Future Trends\n\nWhat's coming next in the world of ${topic}?\n\n` +
    `## 8. Getting Started Today\n\nActionable steps you can take right now.\n\n` +
    `## 9. Measuring Success\n\nKey metrics to track your progress.\n\n` +
    `## 10. Final Thoughts\n\nThe journey with ${topic} is just beginning. Start today and see the difference.`,

  "how-to": (topic, tone) =>
    `# How to Master ${topic}: A Complete Step-by-Step Guide\n\n` +
    `This ${tone} guide walks you through everything you need to know about ${topic}.\n\n` +
    `## Prerequisites\n\nBefore diving in, make sure you have the following ready:\n- Basic understanding of the subject\n- Required tools and resources\n- 30 minutes of focused time\n\n` +
    `## Step 1: Getting Started\n\nBegin by setting up your foundation. A solid start leads to better results.\n\n` +
    `## Step 2: Building Your Knowledge\n\nLayer on complexity gradually. Don't rush this phase.\n\n` +
    `## Step 3: Practical Application\n\nTheory without practice is empty. Apply what you've learned.\n\n` +
    `## Step 4: Optimization\n\nFine-tune your approach based on results.\n\n` +
    `## Step 5: Scaling Up\n\nOnce you've nailed the basics, it's time to scale.\n\n` +
    `## Troubleshooting\n\nCommon issues and their solutions.\n\n` +
    `## Conclusion\n\nYou now have everything you need to succeed with ${topic}.`,

  guide: (topic, tone) =>
    `# The Ultimate Guide to ${topic}\n\n` +
    `Everything you need to know, compiled in one comprehensive ${tone} resource.\n\n` +
    `## Table of Contents\n1. Introduction\n2. Background & Context\n3. Core Concepts\n4. Advanced Strategies\n5. Best Practices\n6. Resources\n\n` +
    `## Introduction\n\n${topic} has become a critical skill in today's landscape. This guide covers everything from fundamentals to advanced techniques.\n\n` +
    `## Background & Context\n\nUnderstanding where ${topic} came from helps you appreciate where it's going.\n\n` +
    `## Core Concepts\n\nThese are the building blocks you need to master before moving forward.\n\n` +
    `## Advanced Strategies\n\nReady to level up? These strategies separate beginners from experts.\n\n` +
    `## Best Practices\n\nIndustry-proven approaches that deliver consistent results.\n\n` +
    `## Resources\n\nCurated list of tools, courses, and communities to accelerate your growth.`,

  opinion: (topic, tone) =>
    `# Why ${topic} Is the Most Important Thing Right Now\n\n` +
    `A ${tone} take on why you should pay attention.\n\n` +
    `## The Current State\n\nLet's be honest — most people are sleeping on ${topic}. Here's why they're wrong.\n\n` +
    `## The Evidence\n\nThe data speaks for itself. Recent trends show a clear shift.\n\n` +
    `## The Contrarian View\n\nSome argue against ${topic}. Here's why their arguments fall flat.\n\n` +
    `## What This Means for You\n\nThe implications are clear. Those who act now will have a significant advantage.\n\n` +
    `## The Bottom Line\n\n${topic} isn't just a trend — it's a paradigm shift. The question isn't whether to engage, but how quickly.`,
};

const socialTemplates: Record<SocialPlatform, (topic: string, tone: string, emojis: boolean) => string> = {
  twitter: (topic, tone, emojis) => {
    const e = emojis ? "🔥💡" : "";
    return `Here's what most people get wrong about ${topic}:\n\n${e} It's not about complexity — it's about consistency.\n\nThread 🧵👇\n\n1/ ${topic} seems overwhelming at first glance.\n\n2/ But the secret? Start small. Build daily habits.\n\n3/ The compound effect is real. 1% better every day = 37x improvement in a year.\n\n4/ Stop overthinking. Start doing.\n\n5/ Your future self will thank you for starting today.\n\n#${topic.replace(/\s+/g, "")} #Growth #Productivity`;
  },
  linkedin: (topic, tone, emojis) => {
    const e = emojis ? "💡" : "";
    return `I spent 5 years studying ${topic}.\n\n${e} Here are 7 lessons I wish I knew from day one:\n\n→ Lesson 1: Consistency beats perfection\n→ Lesson 2: Learn from failures, not just successes\n→ Lesson 3: Network with people ahead of you\n→ Lesson 4: Document your journey\n→ Lesson 5: Adapt quickly to change\n→ Lesson 6: Give value before asking for it\n→ Lesson 7: Think long-term\n\nThe biggest mistake? Waiting for the "right time."\n\nThe right time is now.\n\n#${topic.replace(/\s+/g, "")} #ProfessionalDevelopment #Career`;
  },
  instagram: (topic, tone, emojis) => {
    const e = emojis ? "✨📸" : "";
    return `${e} ${topic} — Where do I even begin?\n\nSwipe for the ultimate breakdown ➡️\n\nHere's what makes ${topic} SO important right now:\n\n✅ It's transforming how we work\n✅ The opportunity is massive\n✅ Early adopters are winning big\n✅ It's more accessible than ever\n\nDon't just scroll past this. Save it. Share it. Act on it.\n\n.\n.\n.\n\n#${topic.replace(/\s+/g, "")} #Motivation #Growth #Inspiration #Success`;
  },
  tiktok: (topic, tone, emojis) => {
    const e = emojis ? "🤯🔥" : "";
    return `POV: You just discovered ${topic}\n\n${e} Wait till you see what it can do...\n\nPart 1: The basics nobody talks about\nPart 2: The hack that changed everything\nPart 3: Why everyone is getting this wrong\n\nDrop a 🔥 if you want Part 2!\n\n#fyp #${topic.replace(/\s+/g, "")} #LearnOnTikTok #Viral`;
  },
};

const emailTemplates: Record<EmailType, (topic: string, cta: string) => string> = {
  "cold-outreach": (topic, cta) =>
    `Subject: Quick question about your ${topic} strategy\n\nHi [Name],\n\nI noticed your company has been growing rapidly — congratulations! I've been working with similar companies on ${topic}, and I had a quick idea I wanted to share.\n\nCompanies like [Similar Company] saw a 40% improvement after implementing a few key changes.\n\nWould you be open to a 15-minute call this week? I'd love to share what I've learned.\n\n${cta}\n\nBest,\n[Your Name]`,
  "follow-up": (topic, cta) =>
    `Subject: Following up on ${topic}\n\nHi [Name],\n\nI wanted to circle back on my previous email about ${topic}.\n\nI understand things get busy. I put together a quick resource that might be helpful regardless of whether we connect.\n\n[Resource Link]\n\nIf you'd like to discuss further, I'm happy to work around your schedule.\n\n${cta}\n\nBest,\n[Your Name]`,
  newsletter: (topic, cta) =>
    `Subject: This Week in ${topic} — What You Need to Know\n\nHey [Name],\n\nWelcome to this week's edition! Here's what's happening in the world of ${topic}:\n\n📰 Top Story: A major shift in the industry landscape\n📊 Data Point: 67% of professionals are now prioritizing ${topic}\n🎯 Quick Tip: Start with the fundamentals before diving into advanced strategies\n\nThat's it for this week. Short, sweet, and actionable.\n\n${cta}\n\nUntil next time,\n[Your Name]`,
  promo: (topic, cta) =>
    `Subject: 🚀 Introducing our new ${topic} solution\n\nHi [Name],\n\nWe've been working on something special, and I couldn't wait to share it with you.\n\nIntroducing [Product Name] — designed to help you master ${topic} in half the time.\n\nWhat you get:\n✅ Step-by-step framework\n✅ Live support community\n✅ Lifetime access to updates\n\nEarly adopters get 30% off — but only until [Date].\n\n${cta}\n\nTo your success,\n[Your Name]`,
};

const adTemplates: Record<AdPlatform, (product: string) => { headlines: string[]; descriptions: string[] }> = {
  google: (product) => ({
    headlines: [
      `${product} — Get Started Today`,
      `Top-Rated ${product} Solution`,
      `${product} | Free Trial Available`,
      `Transform Your Workflow with ${product}`,
      `Trusted by 10,000+ Users`,
    ],
    descriptions: [
      `Discover the power of ${product}. Streamline your process and see results in days, not months. Try it free.`,
      `Join thousands who've already made the switch. ${product} delivers measurable results. Start your free trial today.`,
    ],
  }),
  facebook: (product) => ({
    headlines: [
      `Stop Struggling with ${product} — There's a Better Way`,
      `The #1 ${product} Tool Experts Actually Use`,
      `How 5,000+ Teams Are Winning with ${product}`,
    ],
    descriptions: [
      `Tired of complicated solutions? ${product} makes it simple. See why thousands are making the switch.`,
      `We built ${product} for people who value their time. Simple, powerful, and effective. Try it free for 14 days.`,
    ],
  }),
  instagram: (product) => ({
    headlines: [
      `This ${product} Hack Changes Everything ✨`,
      `POV: You Found the Perfect ${product} Solution`,
      `${product} But Make It Easy 🔥`,
    ],
    descriptions: [
      `You don't need to be an expert to get expert results. ${product} does the heavy lifting so you don't have to. Link in bio! 👆`,
      `Your competition is already using this. ${product} — the tool that levels the playing field. Tap to learn more.`,
    ],
  }),
};

export function generateBlogContent(
  topic: string,
  tone: Tone,
  format: ContentFormat,
  wordCount: number
): string {
  const template = blogTemplates[format](topic, tone);
  const words = template.split(/\s+/);
  if (words.length > wordCount) {
    return words.slice(0, wordCount).join(" ") + "...";
  }
  return template;
}

export function generateSocialContent(
  topic: string,
  tone: Tone,
  platform: SocialPlatform,
  useEmojis: boolean
): string {
  return socialTemplates[platform](topic, tone, useEmojis);
}

export function generateEmailContent(
  topic: string,
  tone: Tone,
  emailType: EmailType,
  cta: string
): string {
  return emailTemplates[emailType](topic, cta);
}

export function generateAdContent(
  product: string,
  tone: Tone,
  platform: AdPlatform
): { headlines: string[]; descriptions: string[] } {
  return adTemplates[platform](product);
}

export function buildContent(
  type: ContentType,
  title: string,
  body: string,
  tone: Tone,
  metadata: Record<string, string | number | boolean | string[]> = {}
): GeneratedContent {
  return {
    id: uuid(),
    type,
    title,
    body,
    tone,
    createdAt: new Date().toISOString(),
    favorite: false,
    metadata,
  };
}
