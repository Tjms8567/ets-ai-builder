import OpenAI from 'openai';
import { logger } from '../utils/logger';
import { GenerationRequest, AIGenerationResponse } from '../types';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Prompt templates for different business types
const promptTemplates = {
  ecommerce: {
    en: `Generate a modern React e-commerce website with the following specifications:
- Business Type: {businessType}
- Features: {features}
- Language: {language}
- Currency: {currency}
- Additional Requirements: {additionalRequirements}

Create a complete React application with:
1. Modern UI using Tailwind CSS
2. Product catalog with search and filtering
3. Shopping cart functionality
4. User authentication
5. Payment integration
6. Responsive design
7. SEO optimization
8. Multi-language support for {language}

Include all necessary components, pages, and configuration files.`,
    bn: `নিম্নলিখিত স্পেসিফিকেশন সহ একটি আধুনিক React ই-কমার্স ওয়েবসাইট তৈরি করুন:
- ব্যবসার ধরন: {businessType}
- বৈশিষ্ট্য: {features}
- ভাষা: {language}
- মুদ্রা: {currency}
- অতিরিক্ত প্রয়োজনীয়তা: {additionalRequirements}

একটি সম্পূর্ণ React অ্যাপ্লিকেশন তৈরি করুন যাতে রয়েছে:
1. Tailwind CSS ব্যবহার করে আধুনিক UI
2. অনুসন্ধান এবং ফিল্টারিং সহ পণ্য ক্যাটালগ
3. শপিং কার্ট কার্যকারিতা
4. ব্যবহারকারী প্রমাণীকরণ
5. পেমেন্ট ইন্টিগ্রেশন
6. রেসপন্সিভ ডিজাইন
7. SEO অপ্টিমাইজেশন
8. {language} এর জন্য বহুভাষিক সহায়তা

সমস্ত প্রয়োজনীয় কম্পোনেন্ট, পেজ এবং কনফিগারেশন ফাইল অন্তর্ভুক্ত করুন।`
  },
  blog: {
    en: `Generate a modern React blog website with the following specifications:
- Business Type: {businessType}
- Features: {features}
- Language: {language}
- Additional Requirements: {additionalRequirements}

Create a complete React application with:
1. Modern UI using Tailwind CSS
2. Blog post listing and individual post pages
3. Category and tag filtering
4. Search functionality
5. Comment system
6. Admin panel for content management
7. SEO optimization
8. Multi-language support for {language}

Include all necessary components, pages, and configuration files.`,
    bn: `নিম্নলিখিত স্পেসিফিকেশন সহ একটি আধুনিক React ব্লগ ওয়েবসাইট তৈরি করুন:
- ব্যবসার ধরন: {businessType}
- বৈশিষ্ট্য: {features}
- ভাষা: {language}
- অতিরিক্ত প্রয়োজনীয়তা: {additionalRequirements}

একটি সম্পূর্ণ React অ্যাপ্লিকেশন তৈরি করুন যাতে রয়েছে:
1. Tailwind CSS ব্যবহার করে আধুনিক UI
2. ব্লগ পোস্ট তালিকা এবং পৃথক পোস্ট পেজ
3. ক্যাটাগরি এবং ট্যাগ ফিল্টারিং
4. অনুসন্ধান কার্যকারিতা
5. মন্তব্য সিস্টেম
6. কন্টেন্ট ম্যানেজমেন্টের জন্য অ্যাডমিন প্যানেল
7. SEO অপ্টিমাইজেশন
8. {language} এর জন্য বহুভাষিক সহায়তা

সমস্ত প্রয়োজনীয় কম্পোনেন্ট, পেজ এবং কনফিগারেশন ফাইল অন্তর্ভুক্ত করুন।`
  },
  portfolio: {
    en: `Generate a modern React portfolio website with the following specifications:
- Business Type: {businessType}
- Features: {features}
- Language: {language}
- Additional Requirements: {additionalRequirements}

Create a complete React application with:
1. Modern UI using Tailwind CSS
2. Hero section with introduction
3. Skills and experience sections
4. Project showcase with filtering
5. Contact form
6. Blog section (if requested)
7. SEO optimization
8. Multi-language support for {language}

Include all necessary components, pages, and configuration files.`,
    bn: `নিম্নলিখিত স্পেসিফিকেশন সহ একটি আধুনিক React পোর্টফোলিও ওয়েবসাইট তৈরি করুন:
- ব্যবসার ধরন: {businessType}
- বৈশিষ্ট্য: {features}
- ভাষা: {language}
- অতিরিক্ত প্রয়োজনীয়তা: {additionalRequirements}

একটি সম্পূর্ণ React অ্যাপ্লিকেশন তৈরি করুন যাতে রয়েছে:
1. Tailwind CSS ব্যবহার করে আধুনিক UI
2. পরিচিতি সহ হিরো সেকশন
3. দক্ষতা এবং অভিজ্ঞতা সেকশন
4. ফিল্টারিং সহ প্রকল্প প্রদর্শনী
5. যোগাযোগ ফর্ম
6. ব্লগ সেকশন (যদি অনুরোধ করা হয়)
7. SEO অপ্টিমাইজেশন
8. {language} এর জন্য বহুভাষিক সহায়তা

সমস্ত প্রয়োজনীয় কম্পোনেন্ট, পেজ এবং কনফিগারেশন ফাইল অন্তর্ভুক্ত করুন।`
  }
};

export class AIService {
  private static instance: AIService;
  private openai: OpenAI;

  constructor() {
    this.openai = openai;
  }

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async generateCode(
    request: GenerationRequest,
    userPlan: string
  ): Promise<AIGenerationResponse> {
    try {
      // Select model based on user plan
      const model = userPlan === 'pro' ? 'gpt-4' : 'gpt-3.5-turbo';
      
      // Get appropriate prompt template
      const businessType = request.businessType.toLowerCase();
      let template = promptTemplates.ecommerce; // default
      
      if (businessType.includes('blog') || businessType.includes('news')) {
        template = promptTemplates.blog;
      } else if (businessType.includes('portfolio') || businessType.includes('personal')) {
        template = promptTemplates.portfolio;
      }

      // Use English template for code generation
      const prompt = template.en
        .replace('{businessType}', request.businessType)
        .replace('{features}', request.features.join(', '))
        .replace('{language}', request.language)
        .replace('{currency}', request.currency)
        .replace('{additionalRequirements}', request.additionalRequirements || 'None');

      logger.info(`Generating code for ${request.businessType} with model ${model}`);

      const completion = await this.openai.chat.completions.create({
        model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert React developer. Generate complete, production-ready React applications with modern best practices. Include all necessary files, components, and configurations. Always use TypeScript and Tailwind CSS for styling.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 4000,
        temperature: 0.7,
      });

      const generatedCode = completion.choices[0]?.message?.content || '';
      const tokensUsed = completion.usage?.total_tokens || 0;

      if (!generatedCode) {
        throw new Error('No code generated by AI');
      }

      logger.info(`Code generation completed. Tokens used: ${tokensUsed}`);

      return {
        success: true,
        generatedCode,
        tokensUsed,
        model
      };
    } catch (error) {
      logger.error('AI code generation error:', error);
      throw new Error('Failed to generate code with AI');
    }
  }

  async generatePrompt(
    request: GenerationRequest,
    language: 'en' | 'bn' = 'en'
  ): Promise<string> {
    const businessType = request.businessType.toLowerCase();
    let template = promptTemplates.ecommerce; // default
    
    if (businessType.includes('blog') || businessType.includes('news')) {
      template = promptTemplates.blog;
    } else if (businessType.includes('portfolio') || businessType.includes('personal')) {
      template = promptTemplates.portfolio;
    }

    return template[language]
      .replace('{businessType}', request.businessType)
      .replace('{features}', request.features.join(', '))
      .replace('{language}', request.language)
      .replace('{currency}', request.currency)
      .replace('{additionalRequirements}', request.additionalRequirements || 'None');
  }

  // Check if user has exceeded usage limits
  async checkUsageLimits(userId: string, userPlan: string): Promise<boolean> {
    try {
      const { supabase } = await import('./supabase');
      
      // Get usage for current month
      const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
      const { data: usage, error } = await supabase
        .from('ai_usage')
        .select('tokens_used')
        .eq('user_id', userId)
        .gte('created_at', `${currentMonth}-01`);

      if (error) {
        logger.error('Error checking usage limits:', error);
        return false;
      }

      const totalTokens = usage?.reduce((sum, record) => sum + record.tokens_used, 0) || 0;
      
      // Define limits based on plan
      const limits = {
        free: 10000,    // 10k tokens per month
        basic: 50000,   // 50k tokens per month
        pro: 200000     // 200k tokens per month
      };

      const limit = limits[userPlan as keyof typeof limits] || limits.free;
      
      return totalTokens < limit;
    } catch (error) {
      logger.error('Error checking usage limits:', error);
      return false;
    }
  }

  // Record AI usage
  async recordUsage(
    userId: string,
    projectId: string,
    model: string,
    tokensUsed: number
  ): Promise<void> {
    try {
      const { supabase } = await import('./supabase');
      
      // Calculate cost (simplified pricing)
      const costPerToken = model === 'gpt-4' ? 0.00003 : 0.000002;
      const cost = tokensUsed * costPerToken;

      await supabase
        .from('ai_usage')
        .insert({
          user_id: userId,
          project_id: projectId,
          model,
          tokens_used: tokensUsed,
          cost
        });

      logger.info(`Recorded AI usage: ${tokensUsed} tokens, cost: $${cost.toFixed(4)}`);
    } catch (error) {
      logger.error('Error recording AI usage:', error);
    }
  }
}