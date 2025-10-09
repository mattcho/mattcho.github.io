# Docs for LangGraph

## [LangGraph Python](https://github.com/langchain-ai/langgraph)

## [LangGraph JS](https://langchain-ai.github.io/langgraphjs)
### Install
    npm install @langchain/langgraph @langchain/core
    npm install @langchain-anthropic

### Example of ReAct agent.
```
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatAnthropic } from "@langchain/anthropic";
import { tool } from "@langchain/core/tools";

import { z } from "zod";

const search = tool(
  async ({ query }) => {
    if (
      query.toLowerCase().includes("sf") ||
      query.toLowerCase().includes("san francisco")
    ) {
      return "It's 60 degrees and foggy.";
    }
    return "It's 90 degrees and sunny.";
  },
  {
    name: "search",
    description: "Call to surf the web.",
    schema: z.object({
      query: z.string().describe("The query to use in your search."),
    }),
  }
);

const model = new ChatAnthropic({
  model: "claude-3-7-sonnet-latest",
});

const agent = createReactAgent({
  llm: model,
  tools: [search],
});

const result = await agent.invoke({
  messages: [
    {
      role: "user",
      content: "what is the weather in sf",
    },
  ],
});
```

## Additional resources
 - [LangChain Forum](https://forum.langchain.com/?_gl=1*u0bc3b*_gcl_au*MjAzMjkzMjE4NC4xNzU5Njc1Mzkz*_ga*MjI0NzE5MDM2LjE3NTk2NzUzOTQ.*_ga_47WX3HKKY2*czE3NTk5OTk0MjUkbzUkZzEkdDE3NjAwMDEwMDQkajYwJGwwJGgw): Connect with the community and share all of your technical questions, ideas, and feedback.
 - [LangChain Academy](https://academy.langchain.com/courses/intro-to-langgraph?_gl=1*u0bc3b*_gcl_au*MjAzMjkzMjE4NC4xNzU5Njc1Mzkz*_ga*MjI0NzE5MDM2LjE3NTk2NzUzOTQ.*_ga_47WX3HKKY2*czE3NTk5OTk0MjUkbzUkZzEkdDE3NjAwMDEwMDQkajYwJGwwJGgw): Learn the basics of LangGraph in our free, structured course.
  - [Tutorials](https://langchain-ai.github.io/langgraphjs/tutorials/): Simple walkthroughs with guided examples on getting started with LangGraph.
  - [Templates](https://langchain-ai.github.io/langgraphjs/concepts/template_applications/): Pre-built reference apps for common agentic workflows (e.g. ReAct agent, memory, retrieval etc.) that can be cloned and adapted.
  - [How-to Guides](https://langchain-ai.github.io/langgraphjs/how-tos/): Quick, actionable code snippets for topics such as streaming, adding memory & persistence, and design patterns (e.g. branching, subgraphs, etc.).
  - [API Reference](https://langchain-ai.github.io/langgraphjs/reference/): Detailed reference on core classes, methods, how to use the graph and checkpointing APIs, and higher-level prebuilt components.
  - [Built with LangGraph](https://www.langchain.com/built-with-langgraph?_gl=1*1p27z01*_gcl_au*MjAzMjkzMjE4NC4xNzU5Njc1Mzkz*_ga*MjI0NzE5MDM2LjE3NTk2NzUzOTQ.*_ga_47WX3HKKY2*czE3NTk5OTk0MjUkbzUkZzEkdDE3NjAwMDEyMzYkajMxJGwwJGgw): Hear how industry leaders use LangGraph to ship powerful, production-ready AI applications.

    

