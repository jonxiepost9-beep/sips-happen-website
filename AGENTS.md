# Dropshipping

The workspace for running a dropshipping store. Each numbered folder is one workflow.

## Where things live

| Folder | What it holds |
|---|---|
| `02_website/` | builds a brand's product landing page and hosts it locally |
| `_shared/` | facts and rules every workflow uses |
| `_tools/` | `links.py` checks that every link and input path resolves |

## Route by task

| If asked to | Go to |
|---|---|
| build or revise a landing page or product page | [02_website](02_website/CONTEXT.md) |
| change our market, store or niche | [store.md](_shared/store.md) |
| check what may be copied or imported | [content-rules.md](_shared/content-rules.md) |
| change or fix code | the `code/` folder inside that workflow, starting with its README |
| add a workflow, such as content or ads | [adding-a-workflow.md](_shared/adding-a-workflow.md) |

## The one rule

A stage starts only when the check at the end of the stage before it has passed.
