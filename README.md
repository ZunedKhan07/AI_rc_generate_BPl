# AI Rocket.Chat App Generator MVP

This is a small MVP for the **AI Rocket.Chat Apps Generator** idea.

The goal of this prototype is to test a simple workflow where a user gives a requirement in plain language, and the tool generates basic Rocket.Chat app files automatically.

## What this MVP does

This MVP currently:

- takes a user requirement as input
- sends the requirement to a Gemini model
- asks the model to generate:
  - `app.json`
  - `App.ts`
- creates a local project folder
- writes the generated files into that folder
- runs `npm install` inside the generated project folder

## Current Flow

1. User provides a requirement for the Rocket.Chat app
2. A prompt is sent to the model
3. The model returns a JSON object containing file contents
4. The tool parses the response
5. Files are written into a new project directory
6. Dependencies are installed automatically

## Example Use Case

A user can give a requirement like:

> create a Rocket.Chat app that tracks messages and responds to certain keywords

The tool will then generate the initial app structure files needed to start the app.

## Project Structure

```bash
MyNewRCApp/
├── app.json
└── App.ts
