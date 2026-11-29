# Backlog агентной реализации

## EDUCATION-001 — наука, технологии и практическое обучение (29 ноября 2026)

Решение владельца: расширить позиционирование до науки и технологий, выделить практическую пользу ИИ, добавить мини-курсы к дайджестам. Текущий срез обновляет публичные тексты, убирает время чтения и уменьшает декоративные иллюстрации. Education — явно «в подготовке». [Предложение первого мини-курса и критерии](EDUCATION-001.md). Сам курс, LMS, аккаунты учащихся и платежи не реализуются этим срезом.

## KB-001 — Private Knowledge Base (21 ноября 2026)

Реализация утверждённого дизайна: приватная библиотека на существующих данных, поиск, источники/ограничения/история, подбор контекста и версионные решения владельца. [Контракт и проверки](KNOWLEDGE-BASE.md). Локальная миграция 018; облако и выкладка требуют отдельного согласования. Следующие улучшения — семантический поиск и использование одобренного контекста агентами — отдельные срезы, без запуска в этой задаче.

## Текущий приоритет — NEWS-003 (14 ноября 2026)

[NEWS-003](NEWS-003.md): все 17 тем 7–14 ноября, 68 языковых версий ES/EN/RU/zh-Hans, source-checked dossier/brief и прежняя карточка решения владельца. Совместимые публичные маршруты, ручной и автоматический выбор языка, честный fallback и actual-release SEO. Suggested for Video у №17 хранит только редакционный brief; сценарий и производство отдельно. Подготовка, импорт, развёртывание и публикация фиксируются разными квитанциями.

## Текущий приоритет — NEWS-002 (7 ноября 2026)

[NEWS-002](NEWS-002.md), Issue #22: отдельный EN/ES-анализ квантовой инфраструктуры уже выпущен; далее приватная вкладка Video Ideas, редакционная навигация и SEO, обычные анонсы доступным каналам. Digital marketing / кампании, видео и собственные рукописи остаются на паузе. Ниже — история предыдущих задач, не разрешение возобновлять их.

## Текущий приоритет — NEWS-001 (7 ноября 2026)

Продолжение: [DISTRIBUTION-002](DISTRIBUTION-002.md) — семь доставленных каналов, Telegram/X отложены владельцем, отдельный статус Meta portfolio, SEO/аналитический аудит и три статичные кампании с прежними двумя кнопками решения. Новые кампании не одобрены и не опубликованы.

Довести проверенную подборку 1–7 ноября до реальных EN/ES URL и доступных проектных каналов. Простая карточка: approve/publish или reject, необязательный комментарий и два флага идей. Контракт, миграция, проверки и rollback: [NEWS-001](NEWS-001.md). Видео/TTS/scripts/Shorts и собственные рукописи заморожены; старое досье не prerequisite. Нижеследующие research/video задачи остаются историческим backlog, а не текущим планом.

**Актуальный порядок ближайших трёх спринтов — `SPRINTS.md` (22.10.2026).** Ниже сохранён каталог задач с прежними S-идентификаторами, а не календарный порядок. Видео пилота 1×6–8 минут; 8–12 — цель масштабирования. Auth/manual inbox реализованы, cloud 004/membership установлены. Локальный source/EN срез и оставшиеся ограничения описаны в `INGESTION.md`. Read-only retention входит в MVP, автоматическая оптимизация — после него.

Каждую задачу выполнять отдельной сессией с чтением AGENTS.md и HLD. Сначала контракт и критерий готовности, затем реализация и проверка. Ниже задания для будущих агентов разработки; в этой сессии дополнительные агенты не запускались.

## S0 — Foundation — выполненный срез

Monorepo, типы, SQL migration, offline demo, портал/editorial UI, Gemini adapter, normalization worker, subtitle/preview renderer, CI и документация. Не считать это полным MVP.

## S1.1 — Supabase integration и durable jobs

PR2 использует существующий To-do-Db-project в схеме `academy`; локальная БД — `dobrov-academy`, порты 563xx. CLI, миграции, проверки RLS/очереди, renewal и graceful shutdown добавлены. Облачный preflight/apply подготовлен, но требует локальных credentials; точный статус проверок — `VALIDATION.md`, процедура — `SUPABASE.md`.

**Задание:** применить migration к локальной Supabase, проверить RLS на реальных ролях, очередь с двумя worker и recovery после падения, добавить renew lease и graceful shutdown. Проверить возможности хостера worker; не внедрять новое облако без решения.

**DoD:** задача берётся одним worker, stale lease не завершает новую попытку, attempts исчерпываются предсказуемо, unsupported stage held. Миграции проходят с чистого состояния, SQL tests зелёные.

## S1.2 — Source ingestion

Реализован локальный срез: allowlisted arXiv metadata + согласованный NASA discovery RSS, dates/flags, aliases/dedupe, provider leases и conditional HTTP; см. `INGESTION.md`. Реальный intake дал 21 AI + 9 physics + 1 NASA candidate; 30 препринтов выгружены для human selection labels. Не считать это full-text research, автоматическим научным ranking или готовым verifier gold set. Cloud install 005/006 и scheduler не включены.

**Задание:** реализовать arXiv по AI/physics и один институтский feed. Category allowlist, лимиты из актуальной документации источника, conditional requests, retries, canonical identity, source license metadata и dedupe. Press releases используются для discovery, primary source хранится отдельно.

**DoD:** реальные DOI/arXiv создают Source + Candidate + Job без дублей; одинаковая работа из разных фидов кластеризуется; произвольный URL/redirect в локальную сеть не загружается. Короткие цитаты и ссылки хранятся отдельно от полного текста. Согласовать конкретный registry источников.

## S2.1 — Auth и редакция

Локальный vertical slice реализован: opt-in Auth, manual inbox, persisted selection и read-only reviewer; end-to-end tests в CI. `EDITORIAL.md`. Остались cloud activation/реальный editor login smoke после review 004; публичная лента пока fixture, published DTO — в срезе article release.

**Задание:** email magic link через Supabase Auth, server-side session verification, editor membership, защищённые routes и команды. Заменить fixture repository в редакции реальной БД; публичная лента видит только published DTO.

**DoD:** anon и обычный authenticated не читают редакцию; editor получает inbox, делает select/reject с причиной; решение сохраняется после перезагрузки; действия CSRF-safe и не доверяют client role/approval flags.

## S2.2 — Ranking и эталон

**Задание:** дешёвый предфильтр, многомерный score с rationale, недельный редактор и мягкая квота AI 70% / physics 30%. Денис размечает тот же пул независимо. Версионировать правила/промпты и фиксировать расхождения.

**DoD:** можно рассчитать recall/согласие, понять причину пропуска и воспроизвести результат конкретной версии. Плохие сюжеты не добираются ради квоты. Нет оптимизации по CTR.

## S3.1 — Budget ledger и model traces

**Задание:** atomic monthly/story/video reservations в Postgres, settlement фактического usage, предотвращение double-spend при retries; AgentRun хранит model/prompt/policy/input hash/usage/cost. Выбрать доступные Gemini model IDs и проверить качество/цену на небольшом наборе.

**DoD:** два конкурентных worker не выходят за лимит; crash/resume не теряет reservation; нет paid calls без reservation; лог не содержит ключей. Ценовая конфигурация имеет дату и источник.

## S3.2 — Research, independent verifier и skeptic

**Задание:** researcher строит dossier только по доступным первоисточникам. Независимый провайдер verifier подтверждает exact quote/locator и научный смысл; skeptic ищет потерю caveats, causation/hype. Добавить separate review records вместо свободных boolean client inputs.

**DoD:** gold-set показывает ошибки на намеренно искажённых выводах; unsupported claims held; утверждения в одном domain не получают шкалу другого. Abstract-only явно маркируется и не выдаётся за full-text review. Платные calls только после S3.1.

## S3.3 — Article + Script ES

**Задание:** writer получает verified dossier и glossary; пишет article и scene-based script по одной семантической базе. Второй проход сверяет каждую ES фразу, заголовок и будущие captions с claims. Добавить редактор версий и выборочный review носителем ES.

**DoD:** новая версия не наследует approval; параграфы и сцены не добавляют фактов; есть limitations/what-next. Модели не подбирают библиографию из памяти.

## S4.1 — TTS и визуальный пакет

**Задание:** провести короткое сравнение TTS по ES, выбрать лицензированный brand voice. Visual Director составляет shot list, права/атрибуцию, authentic-first visuals и explanatory diagrams. Реализовать озвучку с фактической длительностью на сцену.

**DoD:** источник/лицензия каждого asset видны; неизвестные права блокируют выпуск; синтетическая иллюстрация маркирована; glossary произносится корректно. Замерена стоимость на минуту; один и тот же input не оплачивается дважды.

## S4.2 — Полное видео

**Задание:** заменить тихий preview на настоящий scene montage: narration, изображения/схемы, movement, captions, transitions, опциональная лицензированная музыка. Тайминги по TTS; render job с heartbeat, хранение в private bucket, signed preview.

**DoD:** одно 8–12-минутное научное видео с понятным visual style, без зависаний/пустых кадров, с readable captions и references, пригодное к человеческой проверке. Счётчик затрат и время review измерены. Это обязательная часть MVP.

## S5.1 — Release и YouTube

**Задание:** серверный release service проверяет persisted reviews, exact versions и человеческий approval. Реализовать web publication и OAuth/resumable YouTube upload сначала private. Preview approval отдельно от решения public publish. Добавить metadata/title/thumbnail checks.

**DoD:** ни client flag, ни агент не обходят gate. Повтор задачи не создаёт дубль web/video; неоднозначный timeout reconciled. В публичной статье есть evidence, AI disclosure и история. YouTube description содержит источники и ссылку на canonical web.

## S5.2 — Corrections и эксплуатация

**Задание:** immutable versions, публичная Correction, fanout по Publications, error dashboard, DLQ/held inbox, cost и quality metrics. Проверить бюджет на пилоте из нескольких полных выпусков.

**DoD:** одна исправленная claim приводит к обновлению обоих каналов; пользователь видит, что изменилось. Полный real-source → article + video путь пройден. Только после этого принимать решение о публичном запуске и следующей фазе автономии.

## После MVP

Shorts, weekly digest, Telegram/выбранные соцсети, historian citation watch, семантическая дедупликация/pgvector, улучшенный graph UI, retention analytics с ограничениями честности, дополнительные DomainPack. Медицина только с профильной политикой и экспертом.

Обновление после merge PR5: PR6 добавляет production budget ledger и локальные инструменты news brief/планирования. Приоритет пользователя — анализ новостей, контент, голос и видео; paid research/verifier benchmark отложены. Контракт и проверки — PRODUCTION-BUDGET.md, порядок — SPRINTS.md.

## SCI-001 — External Research Review Import

Реализован deterministic Markdown paste/upload → read-only preview → selected authenticated import с оригиналом, provenance, identity dedupe, future-scope archive и reported scientific events. Контракт/DoD — `SCI-001.md`. Следующий предлагаемый срез SCI-002 — primary metadata enrichment и lineage-preserving разрешение pending identity, затем content brief/voice/video; paid research не запускается.

## SCI-002 — Primary Source Metadata Enrichment (реализовано локально)

arXiv metadata verification, Crossref DOI lookup, reviewed DOI/arXiv alias linking и append-only pending identity resolution с immutable metadata snapshots. Reported claims/events и fetched metadata различаются; 0 paid LLM calls. Порядок, reuse и acceptance criteria — SCI-002-PLAN.md. HLD/MVP не расширяются этим срезом. Контракт и readiness следующего content pilot — SCI-002.md.

## FUT-ARXIV-001 — Original manuscript preparation and human-controlled submission (после MVP)

Отдельная будущая возможность для подготовки собственных научных рукописей: исходный исследовательский вопрос, оригинальные данные/методы/анализ, проверяемые references, версии текста и экспорт manuscript/figures/bibliography. Это не пересказ новостей и не ingestion уже опубликованных arXiv papers.

Человек подтверждает авторство/соавторов, научный вклад, методы, данные, права и финальную версию; применимые disclosure/submission требования проверяются перед будущей реализацией. Платформа может готовить пакет и помогать с checklist, но подача в arXiv остаётся явным действием ответственного человека в его аккаунте. Никакой фоновой подачи, автоматического authorship или выдачи импортированного чужого исследования за оригинальную работу. Сохранять lineage original research → manuscript revisions → human approval → submission record; approval новостной статьи не заменяет approval рукописи.

Статус: backlog only, отдельный discovery/architecture review после MVP. В SCI-001/SCI-002 не реализуется, текущий HLD и MVP scope не меняет.


## SCI-003 — Evidence dossier and Editorial Brief

Локальная реализация и контракты — SCI-003.md; human acceptance реального paper pending до сохранённой проверки пользователя. Следующий минимальный срез: exact reviewed dossier/brief → immutable ES/EN article drafts + отдельный Spanish scene-script draft с claim mapping, caveats и metered adapter после pricing/approval. Не повторять extraction и не наследовать publication approval. FUT-ARXIV-001 остаётся отдельной будущей возможностью.

## VIDEO-001 — 31 октября 2026

Реализован технический срез scene/asset/voice/consent contracts и bounded 2D FFmpeg fallback с checksum cache. Видео допускает точные одобренные dossier + brief без web-статьи; прежний published article path сохранён. Это не полный видеопилот, paid adapters/Remotion/publisher отсутствуют. Границы, проверки и следующие срезы — [VIDEO-HLD.md](VIDEO-HLD.md).

## SCI-004 — content drafts, 31 октября 2026

Локальная реализация exact approved dossier/brief → отдельные ES/EN article drafts и ES scene-script: SCI-004.md. Immutable receipts/revisions, metered Gemini adapter, reserve/start/settle, claim/caveat mapping и human review добавлены; migration 013 только локальная. Реальный pilot пока не прошёл acceptance: отсутствуют четыре human claim decisions/whole-dossier approval/final brief и Gemini credentials/model/prices. Не считать synthetic tests реальным контентом. Следующий шаг — закрыть эти prerequisites и выполнить реальный тройной прогон с отчётом usage/cost; никаких TTS/render/upload или cloud install в этом срезе.
