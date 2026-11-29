import Link from 'next/link';
import {selectText as t,type Language} from '../lib/news-languages';
import {topicPath} from '../lib/news-presentation';

/** Editorial direction only: no course enrollment, model calls or production jobs. */
export function LearningDirections({language:l,hasAiStories}:{language:Language;hasAiStories:boolean}) {
  return <section className="learning-directions" id="education" aria-label={t(l,'IA y aprendizaje','AI and learning','ИИ и обучение','人工智能与学习')}>
    <div className="learning-ai">
      <p className="eyebrow">{t(l,'IA EN LA PRÁCTICA','AI IN PRACTICE','ИИ НА ПРАКТИКЕ','人工智能实践')}</p>
      <h2>{t(l,'Sácale el máximo partido a la IA.','Get the most out of AI.','Выжимаем максимум из ИИ.','充分发挥人工智能的价值。')}</h2>
      <p>{t(l,'Mejores preguntas, flujos de trabajo útiles y resultados que puedas comprobar. Nuestro foco: convertir las posibilidades de la IA en habilidades para tu día a día.','Better questions, useful workflows and results you can check. Our focus: turning AI’s possibilities into skills you can use every day.','Лучшие вопросы, полезные рабочие процессы и результат, который можно проверить. Наш фокус — превращать возможности ИИ в навыки для повседневных задач.','提出更好的问题，建立实用流程，核查输出结果。我们的方向是将人工智能的潜力转化为日常可用的技能。')}</p>
      {hasAiStories&&<Link href={topicPath(l,'ai')}>{t(l,'Explorar nuestros artículos sobre IA →','Explore our AI coverage →','Читать материалы об ИИ →','阅读人工智能报道 →')}</Link>}
    </div>
    <div className="learning-education">
      <p className="eyebrow">EDUCATION · {t(l,'EN PREPARACIÓN','IN PREPARATION','В ПОДГОТОВКЕ','筹备中')}</p>
      <h2>{t(l,'De la curiosidad a la práctica.','From curiosity to practice.','От интереса — к практике.','从好奇到实践。')}</h2>
      <p>{t(l,'Además de los resúmenes, estamos preparando minicursos: lecciones breves, un ejercicio y un resultado concreto. Estas son las primeras líneas que queremos desarrollar:','Alongside the digests, we’re planning mini-courses: short lessons, an exercise and a concrete outcome. These are the first directions we want to develop:','В дополнение к дайджестам готовим мини-курсы: короткие уроки, упражнение и конкретный результат. Первые направления, которые хотим развивать:','除了新闻摘要，我们正在规划迷你课程：简短课时、练习和具体学习成果。首批拟探索的方向包括：')}</p>
      <ul>
        <li>{t(l,'Trabajar mejor con IA','Work better with AI','Эффективнее работать с ИИ','用人工智能改善工作')}</li>
        <li>{t(l,'Leer un estudio sin perderse','Make sense of a research paper','Разбираться в научных исследованиях','读懂一篇研究论文')}</li>
        <li>{t(l,'Entender las tecnologías emergentes','Understand emerging technologies','Понимать новые технологии','理解新兴技术')}</li>
      </ul>
      <p className="learning-status">{t(l,'Los cursos aún no están disponibles. Publicaremos aquí el primero cuando esté listo.','Courses are not available yet. The first one will appear here when it is ready.','Курсы пока не запущены. Первый появится здесь, когда будет готов.','课程尚未上线。第一门课程准备好后将在这里发布。')}</p>
    </div>
  </section>;
}
