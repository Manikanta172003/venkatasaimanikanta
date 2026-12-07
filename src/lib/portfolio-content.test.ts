import { describe, expect, it } from 'bun:test';
import { experienceEntries, featuredProjects } from './portfolio-content';

describe('portfolio experience', () => {
  it('lists Aquarient first with the specified role and dates, followed by Shiash', () => {
    expect(experienceEntries.map(({ company }) => company)).toEqual([
      'Aquarient Technologies',
      'Shiash Info Solutions',
    ]);
    expect(experienceEntries[0].role).toBe('Associate Consultant - Data Ops');
    expect(experienceEntries[0].dateRange).toBe('Aug 2025 - Present');
    expect(experienceEntries[0].duration).toBe('~1.5 years');
  });
});

describe('featured projects', () => {
  it('keeps the six projects in the requested order', () => {
    expect(featuredProjects.map(({ title }) => title)).toEqual([
      'SchematicIQ SLD - AI for Electrical Single-Line Diagrams',
      'Doc Extractor',
      'Real-Time Stock Dashboard',
      'Fake News Detection',
      'Sentiment Analysis for Reviews',
      'Crypto Price Prediction',
    ]);
  });

  it('keeps work projects and sentiment analysis free of code links', () => {
    const schematicIq = featuredProjects[0];
    const docExtractor = featuredProjects[1];
    const sentimentAnalysis = featuredProjects[4];

    expect(schematicIq.demoUrl).toBe('https://schematiciq-sld-production.up.railway.app');
    expect('githubUrl' in schematicIq).toBe(false);
    expect('githubUrl' in docExtractor).toBe(false);
    expect('githubUrl' in sentimentAnalysis).toBe(false);
  });

  it('keeps the requested fake-news accuracy and technology tags', () => {
    const fakeNews = featuredProjects[3];

    expect(fakeNews.description).toContain('97% accuracy');
    expect(fakeNews.technologies).toEqual(['Python', 'scikit-learn', 'NLP']);
  });
});