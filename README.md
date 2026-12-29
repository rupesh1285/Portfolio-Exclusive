# Portfolio

The personal site of Rupesh Agarwal: selected work, experience and contact. Built with Next.js, React and Tailwind CSS.

## Where things are

| Path | What it holds |
|---|---|
| `src/lib/site.ts` | Every fact, number and link on the site. Edit content here |
| `src/app/SceneOne.tsx` | Hero |
| `src/components/scene2/` | Work: the RAG fault lab, Litmus readings, Finalist, websites |
| `src/app/SceneThree.tsx` | Profile: experience, skills, certificates |
| `src/app/SceneFour.tsx` | Contact |
| `src/app/opengraph-image.tsx` | The picture shown when the link is shared |

## Where the numbers come from

- **RAG Fault Localization:** the 40-question grids are recorded results from `reports/detective_final.json` in [its repository](https://github.com/rupesh1285/rag-fault-localization).
- **Litmus AI:** the message scores were read from the 8-bit model in `docs/model` of [its repository](https://github.com/rupesh1285/litmus-ai) on 30 December 2026. The rest is in its README.
- **Finalist:** Java times are the median of 20 runs on the live server, before and after tuning.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```
