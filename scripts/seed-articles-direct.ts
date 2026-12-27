// scripts/seed-articles-direct.ts
import { createClient } from '@supabase/supabase-js';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import * as dotenv from 'dotenv';
import matter from 'gray-matter';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(' Error: Missing environment variables');
  console.error('   Pastikan .env.local memiliki:');
  console.error('   - NEXT_PUBLIC_SUPABASE_URL');
  console.error('   - SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

async function seedArticles() {
  console.log(' Starting article seeding...\n');

  const articlesDir = join(process.cwd(), 'content', 'articles');
  
  try {
    const files = readdirSync(articlesDir).filter(f => f.endsWith('.md'));
    
    if (files.length === 0) {
      console.error(' No .md files found in content/articles/');
      process.exit(1);
    }

    console.log(` Found ${files.length} articles\n`);

    const articles = files.map(file => {
      const slug = file.replace('.md', '');
      const filePath = join(articlesDir, file);
      const fileContent = readFileSync(filePath, 'utf-8');
      
      const { data: frontmatter, content } = matter(fileContent);
      
      const title = frontmatter.title || slugToTitle(slug);
      const excerpt = frontmatter.excerpt || frontmatter.description || '';
      const thumbnail = frontmatter.thumbnail || frontmatter.image || '';
      const category = frontmatter.category || 'article';
      const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
      const author = frontmatter.author || 'Rizelwinhaner';
      const publishedAt = frontmatter.publishedAt || frontmatter.date || new Date().toISOString();
      
      return {
        slug,
        title,
        content: content,
        excerpt,
        thumbnail,
        category,
        tags,
        author,
        published_at: publishedAt,
        views: 0,
        shares: 0,
      };
    });

    console.log(' Inserting articles to database...\n');
    
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < articles.length; i++) {
      const article = articles[i];
      const progress = `[${i + 1}/${articles.length}]`;
      
      try {
        const { data, error } = await supabase
          .from('articles')
          .upsert({
            slug: article.slug,
            title: article.title,
            content: article.content,
            excerpt: article.excerpt,
            thumbnail: article.thumbnail,
            category: article.category,
            tags: article.tags,
            author: article.author,
            published_at: article.published_at,
            views: article.views,
            shares: article.shares,
          }, { 
            onConflict: 'slug',
            ignoreDuplicates: false 
          })
          .select('id, slug')
          .single();

        if (error) {
          console.error(` ${progress} Error inserting "${article.slug}":`, error.message);
          errorCount++;
        } else {
          console.log(` ${progress} Inserted: ${article.slug}`);
          successCount++;
        }
      } catch (err: any) {
        console.error(` ${progress} Failed: ${article.slug}`, err.message);
        errorCount++;
      }

      await new Promise(resolve => setTimeout(resolve, 50));
    }

    console.log('\n' + '='.repeat(50));
    console.log(' Seeding Summary:');
    console.log('='.repeat(50));
    console.log(` Success: ${successCount}`);
    console.log(` Failed: ${errorCount}`);
    console.log(` Total: ${articles.length}`);
    console.log('='.repeat(50) + '\n');

    const { count, error: countError } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error(' Could not verify total:', countError.message);
    } else {
      console.log(` Total articles in database: ${count}`);
    }

  } catch (err: any) {
    console.error(' Fatal error:', err.message);
    process.exit(1);
  }
}

seedArticles();