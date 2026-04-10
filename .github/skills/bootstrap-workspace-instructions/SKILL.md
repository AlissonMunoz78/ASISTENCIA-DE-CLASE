---
name: bootstrap-instructions
description: 'Bootstrap workspace instructions for GitHub Copilot by discovering existing conventions, exploring the codebase, and generating or updating guidelines. Use for setting up project-specific AI agent guidance in new or evolving projects.'
argument-hint: 'Optional: specify the instructions file type (copilot-instructions.md or AGENTS.md)'
---

# Bootstrap Workspace Instructions

## When to Use
- Setting up AI agent guidance for a new project
- Updating instructions when project conventions change
- Onboarding new team members to project standards

## Procedure
1. **Discover existing conventions**: Search for existing customization files (.github/copilot-instructions.md, AGENTS.md, README.md, etc.) to avoid duplication.
2. **Explore the codebase**: Use a subagent to thoroughly analyze the project for build commands, architecture decisions, conventions, pitfalls, and key patterns.
3. **Generate or merge instructions**: Create or update the instructions file using the standard template, focusing on relevant sections like Code Style, Architecture, Build and Test, and Conventions.
4. **Iterate**: Ask for feedback on the draft, refine unclear sections, and finalize.

This skill ensures comprehensive, up-to-date workspace instructions that guide AI agents effectively.</content>
<parameter name="filePath">c:\Users\APP MOVILES\taller1\.github\skills\bootstrap-instructions\SKILL.md