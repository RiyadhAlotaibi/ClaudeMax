<div align="center">

<img src=".claude-plugin/icon.png" width="96" alt="أيقونة ClaudeMax">

# ClaudeMax

**حزمة الـ skills الشاملة لـ Claude، من Riyadh AI**

ياهلا والله، معاك رياض الذكي

[![CI](https://github.com/RiyadhAlotaibi/ClaudeMax/actions/workflows/ci.yml/badge.svg)](https://github.com/RiyadhAlotaibi/ClaudeMax/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-c8f58a.svg)](LICENSE)
[![Playbooks](https://img.shields.io/badge/playbooks-841-22c9a0.svg)](library)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-0f1311.svg)](#التثبيت)

[الموقع](https://riyadhalotaibi.github.io/ClaudeMax/) - [الفيلم](#الفيلم) - [التثبيت](#التثبيت) - [الـ skills](#الـ-skills-الأساسية) - [المكتبة](#المكتبة) - [المساهمة](CONTRIBUTING.md)

<img src="assets/site.jpg" width="900" alt="موقع ClaudeMax">

</div>

---

<div dir="rtl">

## ما هو ClaudeMax

يحوّل ClaudeMax أداة Claude Code إلى فريق كامل: مبرمج خبير في 116 لغة برمجة، ومصمم مواقع وهويات فاخرة، وصانع موشن وفيديو، وفني عناية بالجهاز، ومشغّل للمتصفح والجهاز، وكاتب تقارير، وناشر على GitHub. تثبّته مرة واحدة، ثم تطلب ما تريد بكلماتك، والـ router المسمى `max` يتولى الباقي: يختار الـ skills المتخصصة المناسبة، ويجلب playbook يشرح العمل خطوة بخطوة من مكتبة تضم 841 playbook.

- **نواة من 20 skill** لا تُحمّل إلا عند الحاجة، فيبقى Claude سريعا.
- **841 playbook** في 20 فئة، والبحث فيها بالعربية والإنجليزية.
- **نظام تصميم متكامل** وُلد من [RiyadhShop](https://github.com/RiyadhAlotaibi/RiyadhShop): عشرة ثيمات، وتدرجات لونية، وموجات، وحركة فاخرة.
- **49 خطا مجانيا**، منها 34 خطا عربيا (رقعة، وطابع مغربي، ونسخ، وكوفي، ونستعليق وغيرها)، وكل منها يُثبّت بأمر واحد.
- **أدوات حقيقية، لا نصائح فقط**: سكربتات PowerShell لمكافحة الفيروسات والتحديثات والتنظيف، وسكربت للتحكم بالجهاز، ومولّد تقارير، ومثبّت خطوط، وقالب جاهز لبدء فيديو بـ Remotion، وقالب landing page.
- **دعم الجهاز المشترك**: حساب Claude واحد، ومجلد وقواعد مستقلة لكل شخص.

## الفيلم

فيلم تعريفي مدته 47 ثانية تقريبا: يرحّب بك رياض الذكي، وتطلب منه متجر عطور فخما، فيصممه ويبنيه وينشره على GitHub Pages أمامك.

[![فيلم ClaudeMax](assets/film-poster.jpg)](https://riyadhalotaibi.github.io/ClaudeMax/#film)

[شاهده على الموقع](https://riyadhalotaibi.github.io/ClaudeMax/#film) - [حمّل نسخة 4K](<https://github.com/RiyadhAlotaibi/ClaudeMax/releases/download/film-v1/ClaudeMax-4K.mp4>) (3840x2160، و60 إطارا في الثانية، دون صوت)

## التثبيت

داخل Claude Code:

</div>

```
/plugin marketplace add RiyadhAlotaibi/ClaudeMax
/plugin install claudemax@riyadh-ai
```

<div dir="rtl">

ابدأ جلسة جديدة. سيرحب بك ClaudeMax بعبارة "ياهلا والله، معاك رياض الذكي"، ويفحص إعداداتك دون أن يسألك، ثم يطرح سؤالا واحدا: بماذا يبدأ أولا؟ وهذا كل الإعداد.

**المتطلبات:** Claude Code، وNode.js 18 أو أحدث لتشغيل السكربتات. وWindows 10 أو 11 لسكربتات العناية بالجهاز. واختياريا: FFmpeg وnpm للفيديو، وGitHub CLI للنشر.

## اطلب ما تريد

</div>

```text
سو لي متجر عطور بتصميم ذهبي فاخر وارفعه على GitHub
افحص جهازي ونظفه، وطلع لي تقرير
Build a CLI in Rust that renames photos by date, with tests
Make a 15 second promo video for my brand in story format
Give me 30 name ideas for a coffee brand in Riyadh
```

<div dir="rtl">

يقرر ClaudeMax بنفسه أي الـ skills يستخدم. وعند طلب مثل "ارفعه على GitHub" يتأكد أولا أنك مسجل الدخول؛ وإن لم تكن كذلك، يطلب منك تسجيل الدخول من متصفحك وينتظرك. ولا يكتب كلمة مرور أبدا.

## الـ skills الأساسية

| الـ skill | ماذا تفعل |
| --- | --- |
| `max` | الـ router: يفهم المطلوب، ويختار الـ skills والـ playbooks، مع عشر طرق للتفكير، ووضع squad، ومعيار للجودة |
| `setup` | تحية التشغيل الأول، وفحص صامت للبيئة، وسؤال واحد، ثم حفظ اختياراتك |
| `profiles` | جهاز واحد لعدة أشخاص: مجلد وقواعد وجلسات لكل شخص |
| `code` | فهم أي codebase بسرعة، والبناء على دورات قصيرة، وتتبع الأخطاء وإصلاحها، وتشغيل subagents بالتوازي في المهام الكبيرة |
| `languages` | 116 لغة برمجة و8 لغات منطوقة (العربية، والإنجليزية، والتركية، والفارسية، والأردية، والفرنسية، والإسبانية، والإندونيسية) |
| `ideas` | عشرون فكرة مختلفة أو أكثر بأساليب إبداعية منظمة، مع تقييمها وتطوير أفضلها |
| `web` | مواقع ومتاجر ولوحات متابعة بأسلوب RiyadhShop، مختبرة ومنشورة |
| `design-system` | الـ tokens، وعشرة ثيمات، وتدرجات، وموجات، وتأثير الزجاج، وأدوات مساعدة للحركة، ومبدّل للثيمات |
| `animation` | حركة فاخرة: ظهور تدريجي، ولمعان ذهبي، ومشاهد مع التمرير، وview transitions، وقواعد 60 fps |
| `video` | إعلانات Remotion بمقاسات 16:9 و1:1 و9:16، ووصفات FFmpeg، ونصوص مصاحبة (captions) |
| `brand` | هويات، وشعارات SVG، ولوحات ألوان، وحزم للسوشيال ميديا، وإعلانات، وأدلة هوية |
| `fonts` | 49 خطا مجانيا مع مخرجات CSS، وتثبيت بأمر واحد على Windows وmacOS وLinux |
| `reports` | من Markdown أو JSON إلى تقرير HTML مستقل وملف PDF، مع دعم العربية من اليمين إلى اليسار |
| `pc-care` | فحص الفيروسات، وWindows Update، وتحديث التطبيقات، وتنظيف التخزين، وفحص الملفات، ودرجة لصحة الجهاز |
| `device` | فتح التطبيقات والروابط، والنوافذ، ولقطات الشاشة، والحافظة، والإشعارات، كلها من سكربت واحد |
| `browser` | قيادة المتصفح، واختبار الصفحات، والتأكد من تسجيل الدخول قبل أي عمل على الإنترنت |
| `github` | المستودع، وREADME، والترخيص، وCI، وPages، والـ topics، مع التحقق من نجاح كل الفحوص |
| `security` | تحصين دفاعي: الـ headers، وCSP، وrate limits، والحماية من الحقن وXSS، ورفع الملفات |
| `edit` | تعديلات دقيقة على الأجزاء المطلوبة فقط، في أي نوع من الملفات |
| `library` | البحث في الـ 841 playbook وفتحها |

## المكتبة

| الفئة | الـ playbooks | الفئة | الـ playbooks |
| --- | ---: | --- | ---: |
| لغات البرمجة | 116 | DevOps | 40 |
| الأمن | 60 | الأفكار | 40 |
| تصميم الويب | 60 | الفيديو | 40 |
| وكلاء الذكاء الاصطناعي | 50 | التقارير | 35 |
| Backend | 50 | الأتمتة | 30 |
| قواعد البيانات | 50 | GitHub | 30 |
| الحركة والأنيميشن | 40 | العناية بالجهاز | 30 |
| تصميم الهويات | 40 | الجودة | 30 |
| الخطوط والطباعة | 30 | التطبيقات | 25 |
| الإنتاجية | 20 | التجارة الإلكترونية | 25 |

لكل playbook البنية نفسها: متى تستخدمه، وبداية سريعة، والخطوات الأساسية، والأخطاء الشائعة، وقائمة تحقق "done when". والأوامر التي تغيّر شيئا في نظامك تحمل علامة "(ask first)".

</div>

```bash
node scripts/library.mjs search "stripe checkout"
node scripts/library.mjs search "متجر ذهبي"
node scripts/library.mjs show web-hero
```

<div dir="rtl">

تصفحها كلها على [الموقع](https://riyadhalotaibi.github.io/ClaudeMax/#library).

## نماذج من أعمال ClaudeMax

</div>

<div align="center">

<img src="assets/store-template.jpg" width="880" alt="قالب صفحة هبوط لمتجر فاخر بالثيم الذهبي الملكي">

*قالب الـ landing page بالثيم الذهبي الملكي، بالعربية ومن اليمين إلى اليسار*

<img src="assets/video.jpg" width="880" alt="لقطات من قالب الإعلان بـ Remotion">

*قالب الإعلان بـ Remotion: المقاس العريض، وبطاقات المزايا، ومقاس الستوري*

<img src="assets/report.jpg" width="560" alt="تقرير عربي أنشأه report.mjs">

*تقرير من Markdown بالثيم الذهبي*

</div>

<div dir="rtl">

## الثيمات والخطوط

عشرة ثيمات، لكل منها تدرجاته وموجاته: `shop` (العاجي والبرونزي من RiyadhShop)، و`night` (أخضر الرياض على خلفية شبه سوداء)، و`gold`، و`royal-gold`، و`rose`، و`emerald`، و`mint`، و`grape`، و`soft-dark`، و`noir`.

</div>

```bash
node skills/fonts/scripts/fonts.mjs css riyadhshop     # web CSS for a preset
node skills/fonts/scripts/fonts.mjs install luxury-ar  # install for your user
```

<div dir="rtl">

## العناية بالجهاز بأمان

| السكربت | ماذا يقرأ | لا يغيّر شيئا إلا مع |
| --- | --- | --- |
| `pc-health.ps1` | الأقراص، والذاكرة، ومكافحة الفيروسات، والجدار الناري، والتحديثات، وبرامج بدء التشغيل، ودرجة صحة الجهاز | لا شيء |
| `av-scan.ps1` | حالة Defender وسجله | <span dir="ltr">`-Scan Quick, Full or Custom`</span> |
| `win-update.ps1` | تحديثات Windows المعلقة | <span dir="ltr">`-Install`</span> |
| `app-update.ps1` | التطبيقات التي لها تحديثات (winget) | <span dir="ltr">`-Id`</span> أو <span dir="ltr">`-All`</span> |
| `storage-clean.ps1` | المساحة الممكن استعادتها حسب الفئة | <span dir="ltr">`-Apply -Targets ...`</span> |
| `scan-files.ps1` | الـ hash، والتوقيع، وDefender، والبحث في VirusTotal | <span dir="ltr">`-Upload`</span> |

يعرض عليك Claude النتائج أولا، ويستأذنك قبل أن يطبّق أي شيء.

## الجهاز المشترك

</div>

```bash
node skills/profiles/scripts/profiles.mjs add "Riyadh"
node skills/profiles/scripts/profiles.mjs add "Tamim"
node skills/profiles/scripts/profiles.mjs apply
```

<div dir="rtl">

يحصل كل شخص على مجلد خاص به، ويحصل Claude على قواعد في قسم مميّز داخل <span dir="ltr">`~/.claude/CLAUDE.md`</span>: أن يسأل من المتحدث متى كان ذلك مهما، وأن يعمل في مجلد ذلك الشخص فقط، وأن يسمي الجلسات باسم صاحبها.

## هيكل المشروع

</div>

```text
.claude-plugin/   plugin.json, marketplace.json, icon
hooks/            the SessionStart greeting
skills/           the 20 core skills with their scripts, assets and templates
library/          841 playbooks in 20 folders, plus index.json
scripts/          library search, validator, site builder
site/             the GitHub Pages website
```

<div dir="rtl">

## حدود بصراحة

- يتكون ClaudeMax من skills وسكربتات وplaybooks لـ Claude. يجعل Claude أسرع وأكثر اتساقا، لكنه يبقى Claude في النهاية.
- يخطط وضع squad لعدد كبير من العاملين بالتوازي، لكن المنصة التي تشغّل عليها Claude هي التي تحدد كم منهم يعمل في الوقت نفسه.
- الخط الخاص بـ Claude وخط Arial تجاريان، لذلك ليسا ضمن الحزمة. البدائل المجانية المشابهة موجودة، ومكتوب عليها أنها بدائل. وخط Alkalami مستوحى من الخط المغربي، وليس خطا مغربيا صارما.
- سكربتات العناية بالجهاز مخصصة لـ Windows. أما على macOS وLinux فتستخدم الـ skills أوامر النظام نفسه بقواعد الأمان نفسها.
- الأدوات تتغير بسرعة. كل playbook يذكر الإصدارات التي يستهدفها، والمساهمات تبقيها محدّثة.

## المساهمة

نرحب بأي playbook جديد. اقرأ [CONTRIBUTING.md](CONTRIBUTING.md)، وأضف ملفك، وشغّل `node scripts/library.mjs build` و`node scripts/validate.mjs`، ثم افتح pull request.

## الأمان

اطلع على [SECURITY.md](SECURITY.md) لمعرفة قواعد الأمان وطريقة الإبلاغ عن ثغرة.

## الترخيص والشكر

الترخيص [MIT](LICENSE). Copyright (c) 2026 [Riyadh Alotaibi](https://github.com/RiyadhAlotaibi)، خبير تقنية معلومات، ومصمم هويات تجارية وإعلانات، ومطوّر مواقع وبرمجيات.

الخطوط من Google Fonts بترخيص SIL Open Font License أو Apache 2.0. ويعتمد إخراج الفيديو على [Remotion](https://www.remotion.dev)، وله شروط ترخيص خاصة بالشركات.

</div>
