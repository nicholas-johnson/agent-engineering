# Further reading and extensions

## The exercise

1. Pick one reading from the list below. The ones marked ⭐ are good places to start.
2. Read the part the entry points you to. You don't need the whole paper.
3. Write two or three sentences connecting it to one of this module's demos or playgrounds. What did the paper do that the demo does in miniature? What did it find that the demo shows, or doesn't?
4. Then start one of the extensions at the end, or one of your own.

## Reading list

### 1. Try it and see

**⭐ Grace, M., Hadfield, J., Olivares, R. and De Jonghe, J. (2026). "Demystifying evals for AI agents." Anthropic, 9 January 2026.**
https://www.anthropic.com/research/demystifying-evals-for-ai-agents

A practical guide from the team that evaluates Claude. It sorts graders into three kinds (code-based, model-based and human) and lists what each kind covers: its code-based list includes static analysis and transcript analysis, which are demos 2 and 5. It also explains pass@k and pass^k, and says to read transcripts before you trust a score. Read it as a map of the whole module.

**Husain, H. (2024). "Your AI Product Needs Evals." 29 March 2024.**
https://hamel.dev/blog/posts/evals/

Why "try it and see" stops working, from someone who has built evals for many companies. Read "Level 1: Unit Tests" (demo 2 and 3's checks in code) and "Looking At Your Traces" (demo 7).

### 2. Static analysis

**Yu, T., Zhang, R., Yang, K., Yasunaga, M., Wang, D., Li, Z., et al. (2018). "Spider: A Large-Scale Human-Labeled Dataset for Complex and Cross-Domain Semantic Parsing and Text-to-SQL Task." *Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing*, 3911–3921.**
https://arxiv.org/abs/1809.08887

A benchmark for models that write SQL, as Kerrick's assistant does. Read Section 6, "Evaluation Metrics": it compares the query's text (exact matching) with the query's results (execution accuracy), and says each can be wrong, one by failing right queries and the other by passing wrong ones. Demo 2 checks the text without running it; demo 3 checks the answer. Connects to the [write-a-check](../playground/write-a-check/) playground.

### 3. Golden tests

**⭐ Ribeiro, M. T., Wu, T., Guestrin, C. and Singh, S. (2020). "Beyond Accuracy: Behavioral Testing of NLP Models with CheckList." *Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics*, 4902–4912.**
https://arxiv.org/abs/2005.04118

Testing a model the way software is tested: by capability, with many cases built from templates. Read Section 2.3, "Generating Test Cases at Scale", which is how `data/build_cases.py` makes the large set, and Section 2.2, "Test Types". It connects to demo 3's small and large sets.

**Liang, P., Bommasani, R., Lee, T., Tsipras, D., Soylu, D., Yasunaga, M., et al. (2023). "Holistic Evaluation of Language Models." *Transactions on Machine Learning Research*.**
https://arxiv.org/abs/2211.09110

HELM measured 30 models on many scenarios and seven kinds of measure, not just accuracy. Read Section 4, "General metrics": calibration, robustness, fairness, bias, toxicity and efficiency sit alongside accuracy, much as demo 8's gate puts cost and speed next to right answers.

### 4. An LLM as judge

**⭐ Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., Wu, Z., Zhuang, Y., et al. (2023). "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena." *Advances in Neural Information Processing Systems 36 (NeurIPS 2023), Datasets and Benchmarks Track*, 46595–46623.**
https://arxiv.org/abs/2306.05685

The paper that made "LLM-as-a-judge" a standard method, and measured its weaknesses. Read Section 3.3, "Limitations of LLM-as-a-Judge", for position, verbosity and self-enhancement bias, and Section 3.4 for the fixes, including reference-guided judging. Demo 4's judge changed its mind on 9 of 30 pairs when they were swapped; the [judge-bias](../playground/judge-bias/) playground shows what the reference answer is worth.

**Wang, P., Li, L., Chen, L., Cai, Z., Zhu, D., Lin, B., et al. (2024). "Large Language Models are not Fair Evaluators." *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 9440–9450.**
https://arxiv.org/abs/2305.17926

Swapping the order of two answers flipped the verdicts of GPT-4 and ChatGPT. Read Section 2.2, "Revealing the Positional Bias", and Section 3 for three ways of calibrating it. This is demo 4's "asked both ways round".

**⭐ Shankar, S., Zamfirescu-Pereira, J. D., Hartmann, B., Parameswaran, A. G. and Arawjo, I. (2024). "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences." *Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology (UIST '24)*, 1–14.**
https://arxiv.org/abs/2404.12272

A tool that checks LLM graders against a person's grades, and what happened when people used it. Read Section 7.3.1, "Criteria drift": grading outputs changed what people thought the criteria should be. Labelling `data/labelled_replies.json` was the same: deciding whether G24-v2 passed meant deciding whether the saved reason counts.

**Thakur, A. S., Choudhary, K., Ramayapally, V. S., Vaidyanathan, S. and Hupkes, D. (2025). "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges." *Proceedings of the Fourth Workshop on Generation, Evaluation and Metrics (GEM²)*, 404–430.**
https://arxiv.org/abs/2406.12624

Thirteen judge models against human scores. Read Section 4.1: judges that agreed with people over 90% of the time could still give scores more than 10 points off. Agreement alone, as in demo 4, isn't the whole story.

**Liu, Y., Iter, D., Xu, Y., Wang, S., Xu, R. and Zhu, C. (2023). "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment." *Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing*, 2511–2522.**
https://arxiv.org/abs/2303.16634

A judge that writes its own evaluation steps, then fills in a form. Read Section 2, "Method", and in Section 4 the part headed "Will G-Eval prefer LLM-based outputs?", an early warning that judges may favour text written by models.

### 5. Agent analysis

**⭐ Yao, S., Shinn, N., Razavi, P. and Narasimhan, K. (2024). "τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains." arXiv:2406.12045. Also in *ICLR 2025*.**
https://arxiv.org/abs/2406.12045

An agent with tools and a written policy serves a user played by a model, and each run is scored by comparing the database at the end with the state it should be in. That is exactly how demo 3 grades Kerrick's claims. Read Section 3 for the setup, then the paragraph headed "Pass^k metric" for demo 6. Connects to the [messy-questions](../playground/messy-questions/) playground.

**Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O., et al. (2024). "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?" *International Conference on Learning Representations (ICLR 2024)*.**
https://arxiv.org/abs/2310.06770

Agents fix real GitHub issues, and a fix only counts if the repository's own tests pass. Read Section 2.2, "Task Formulation", and Appendix A.3, "Execution-Based Validation". It's outcome checking for code, where demo 5 also reads the path the agent took.

### 6. Run it again

**⭐ Miller, E. (2024). "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations." arXiv:2411.00640.**
https://arxiv.org/abs/2411.00640

An eval is an experiment on a sample of questions, so its score has an error bar. Read Section 3.1, "Resampling", which is demo 6's interval; Section 4.2, "Paired analysis", which is why demo 6 compares v1 and v2 question by question; and Section 5, "Power analysis", which is the [how-many-questions](../playground/how-many-questions/) playground.

**Efron, B. (1979). "Bootstrap Methods: Another Look at the Jackknife." *The Annals of Statistics* 7(1): 1–26.**
https://doi.org/10.1214/aos/1176344552

Where resampling with replacement comes from. The abstract and the first examples are enough to see why demo 6's 10,000 resamples give an interval. We couldn't check the paper's section headings, so start with the abstract.

**Wilson, E. B. (1927). "Probable Inference, the Law of Succession, and Statistical Inference." *Journal of the American Statistical Association* 22(158): 209–212.**
https://doi.org/10.1080/01621459.1927.10502953

The Wilson interval: a better error bar for a pass rate than the obvious one, especially near 0% or 100%, where v1 sits. A four-page note. We confirmed the citation but couldn't read the text online.

### 7. In production

**Reason, J. (2000). "Human error: models and management." *BMJ* 320(7237): 768–770.**
https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/

The Swiss cheese model: every defence has holes, and accidents happen when the holes line up. Read the section "The Swiss cheese model of system accidents". Demo 7's checks, judged sample and review queue are slices of cheese, and the last lines of its output show what got through.

**OpenTelemetry (2026). "Semantic conventions for generative AI." v0.1.0, 21 November 2026.**
https://github.com/open-telemetry/semantic-conventions-genai

An emerging standard for what a trace of a model call or an agent should record, so tools from different companies can read each other's traces. Read the agent spans page, `docs/gen-ai/gen-ai-agent-spans.md`, and compare its fields with one line of demo 7's `07_traces.jsonl`. Still in development.

### 8. Ready to ship

**⭐ Breck, E., Cai, S., Nielsen, E., Salib, M. and Sculley, D. (2017). "The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction." *2017 IEEE International Conference on Big Data*, 1123–1132.**
https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/

Google's checklist of 28 tests for deciding whether a machine learning system is ready for production. Read Section VI.A, "Computing an ML Test Score", and Table V: the final score is the lowest of four areas, not the average, so one weak area fails the whole system. Demo 8's gate works the same way.

**Warner, A. and Davidovič, Š., with Hidalgo, A., Beyer, B., Smith, K. and Duftler, M. (2018). "Canarying Releases." Chapter 16 of *The Site Reliability Workbook*, ed. Beyer, B., Murphy, N. R., Rensin, D. K., Kawahara, K. and Thorne, S. O'Reilly.**
https://sre.google/workbook/canarying-releases/

How to release a change to a small share of real traffic first and compare it with the rest. Read "Selecting and Evaluating Metrics" and "Before/After Evaluation Is Risky". It's the next step after demo 7's shadow run.

### Where it went next

**Es, S., James, J., Espinosa Anke, L. and Schockaert, S. (2024). "RAGAs: Automated Evaluation of Retrieval Augmented Generation." *Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations*, 150–158.**
https://arxiv.org/abs/2309.15217

Judging a RAG system without reference answers: is the answer supported by what was retrieved, does it answer the question, and was the retrieved text relevant? Read Section 3, "Evaluation Strategies". Use it to evaluate Module 6's assistant the way this module evaluates Kerrick's.

**Perez, E., Ringer, S., Lukošiūtė, K., Nguyen, K., Chen, E., Heiner, S., et al. (2023). "Discovering Language Model Behaviors with Model-Written Evaluations." *Findings of the Association for Computational Linguistics: ACL 2023*, 13387–13434.**
https://arxiv.org/abs/2212.09251

Models wrote 154 test sets, which found behaviours nobody had tested for. Read Section 3.3, "Data Quality: Quantitative Analysis", for how people checked a sample of what the models wrote. Connects to the [synthetic-questions](../playground/synthetic-questions/) playground.

## Books, videos and posts

- **Kohavi, R., Tang, D. and Xu, Y. (2020). *Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing*. Cambridge University Press.** https://doi.org/10.1017/9781108653985. The standard book on A/B tests. Chapter 3, "Twyman's Law and Experimentation Trustworthiness", is about results that look too good to be true; Chapter 15 is about ramping a change up to more traffic.
- **Yan, E. (2024). "Evaluating the Effectiveness of LLM-Evaluators (aka LLM-as-Judge)." 18 August 2024.** https://eugeneyan.com/writing/llm-evaluators. A survey of the research on LLM judges, written for people building them. Read "Aligning LLM-evaluators to our criteria".
- **OpenAI. "Evaluation best practices."** https://developers.openai.com/api/docs/guides/evaluation-best-practices. How to choose between metric-based, human and model graders. OpenAI's hosted Evals platform is being shut down (read-only since 31 October 2026, closing 30 November 2026); the guide still applies to evals you run yourself, as this module does.
- **SQLite. "Compile-Time Authorization Callbacks."** https://www.sqlite.org/c3ref/set_authorizer.html. The documentation behind demo 2's static analysis.

## Extensions

Bigger projects than the playground, from an afternoon (★) to a weekend (★★★).

- ★ **Evals in CI.** Turn demo 8 into a `pytest` file that runs a small, fast part of the golden set and fails when a bar is missed. Run it from a GitHub Actions workflow on every change to `data/kerrick/`. Decide what to do when a flaky question fails once.
- ★ **An eval report.** Read the demos' output files and write one HTML page: scores by version and by kind of question, the gate, and links to the failing transcripts. What would a manager need to see to approve a release?
- ★★ **Test the router.** v4 sends a question to Terra when it contains a claim number. Write a golden set for the router alone (questions labelled "needs Terra" or not, including tricky ones), and measure its precision and recall. Then replace the regular expression with a cheap model, and compare.
- ★★ **Evaluate another assistant.** Pick Module 6's RAG assistant or Module 8's Ask Dormouse, write a golden set of 30 questions for it, and run demos 3, 4 and 6 against it. What was hardest to make objective?
- ★★ **An A/B test.** Simulate a month of traffic split between v1 and v4, with a pass rate from the golden set for each. Work out how many days it takes to be sure v4 isn't worse, and what happens if you peek at the results every day.
- ★★★ **A review tool.** Build a small web page (with Lovable, Claude Code or Cursor, from Module 7) that shows demo 7's review queue, lets a person mark each trace right or wrong with a note, and saves the confirmed ones as new golden cases.
- ★★★ **Real traces.** Make `data/kerrick/assistant.py` send OpenTelemetry spans that follow the generative AI conventions to a local trace viewer, such as Jaeger or Arize Phoenix. Find the slowest step of the slowest claim.
- ★★★ **Teach Luna.** Collect v1's correct claim settlements and put a few in Luna's prompt as worked examples, or fine-tune a small model on them. Run it through demo 8's gate. Can a cheap model be taught the job, and how would you know it hadn't just memorised the golden set?

The citations and links were checked on 26 November 2026. Two couldn't be read in full: the text of Wilson (1927) and the section headings of Efron (1979). Their details were confirmed through Crossref.
