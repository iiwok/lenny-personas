#!/usr/bin/env node

/**
 * Export persona data to individual markdown files
 * These can be imported directly into Notion pages
 */

const fs = require('fs');
const path = require('path');

// Load persona data
const personas = JSON.parse(fs.readFileSync('./src/persona-one-pagers.json', 'utf8'));
const outputDir = './persona-markdown-exports';

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

function exportPersona(slug, persona) {
  let markdown = `# ${persona.name}\n\n`;

  markdown += `---\n\n`;

  // Background
  if (persona.background) {
    markdown += `## Background\n\n${persona.background}\n\n---\n\n`;
  }

  // Core Philosophy
  if (persona.core_philosophy && persona.core_philosophy.length > 0) {
    markdown += `## Core Philosophy\n\n`;
    persona.core_philosophy.forEach(p => {
      markdown += `- ${p}\n`;
    });
    markdown += `\n---\n\n`;
  }

  // Mental Models
  if (persona.mental_models && persona.mental_models.length > 0) {
    markdown += `## Mental Models\n\n`;
    persona.mental_models.forEach(model => {
      if (typeof model === 'object' && model.name) {
        markdown += `### ${model.name}\n\n`;
        if (model.description) {
          markdown += `${model.description}\n\n`;
        }
      }
    });
    markdown += `---\n\n`;
  }

  // Frameworks
  if (persona.frameworks && persona.frameworks.length > 0) {
    markdown += `## Frameworks\n\n`;
    persona.frameworks.forEach(fw => {
      if (typeof fw === 'object' && fw.name) {
        markdown += `### ${fw.name}\n\n`;
        if (fw.description) {
          markdown += `${fw.description}\n\n`;
        }
      }
    });
    markdown += `---\n\n`;
  }

  // Communication Style
  if (persona.communication_style) {
    markdown += `## Communication Style\n\n${persona.communication_style}\n\n---\n\n`;
  }

  // Examples
  if (persona.examples && persona.examples.length > 0) {
    markdown += `## Examples\n\n`;
    persona.examples.forEach((example, idx) => {
      if (typeof example === 'object' && example.situation) {
        markdown += `### Example ${idx + 1}\n\n`;
        markdown += `**Situation:** ${example.situation}\n\n`;
        markdown += `**Approach:** ${example.approach}\n\n`;
        markdown += `**Outcome:** ${example.outcome}\n\n`;
      }
    });
    markdown += `---\n\n`;
  }

  // Key Quotes
  if (persona.key_quotes && persona.key_quotes.length > 0) {
    markdown += `## Key Quotes\n\n`;
    persona.key_quotes.forEach(quote => {
      markdown += `> ${quote}\n\n`;
    });
    markdown += `---\n\n`;
  }

  // When to Consult
  if (persona.when_to_consult && persona.when_to_consult.length > 0) {
    markdown += `## When to Consult\n\n`;
    persona.when_to_consult.forEach(w => {
      markdown += `- ${w}\n`;
    });
  }

  // Write to file
  const filename = `${slug}.md`;
  const filepath = path.join(outputDir, filename);
  fs.writeFileSync(filepath, markdown, 'utf8');

  return filename;
}

console.log('📝 Exporting personas to markdown...\n');

let exported = 0;
const personaSlugs = Object.keys(personas);

for (const slug of personaSlugs) {
  const persona = personas[slug];
  const filename = exportPersona(slug, persona);
  console.log(`✓ Exported: ${filename}`);
  exported++;
}

console.log(`\n✅ Exported ${exported} personas to: ${outputDir}/`);
console.log('\n📋 How to import into Notion:');
console.log('1. Open a persona page in your database');
console.log('2. Type "/" and select "Import"');
console.log('3. Choose "Markdown & CSV"');
console.log('4. Select the corresponding .md file');
console.log('5. The content will be imported and formatted automatically!\n');
console.log('💡 Tip: You can select multiple files at once to batch import!');
