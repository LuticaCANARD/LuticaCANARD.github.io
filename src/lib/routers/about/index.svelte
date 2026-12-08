<script lang="ts">
  import {
    contacts,
    experience,
    qualifications,
    type Achievement,
    type Language,
  } from '../../../content'
  import type { Copy } from '../../../locale'
  import { activities, portfolioProjects, technicalStack } from '../../../portfolio'

  let { t, language }: { t: Copy; language: Language } = $props()
</script>

{#snippet achievementList(achievements: readonly Achievement[])}
  <ul class="experience-projects achievement-list">
    {#each achievements as achievement (achievement.title.ko)}
      <li>
        <strong>{achievement.title[language]}</strong>
        <p>{achievement.detail[language]}</p>
      </li>
    {/each}
  </ul>
{/snippet}

<article class="reading portfolio">
  <section class="portfolio-page" aria-labelledby="portfolio-experience">
    <header class="portfolio-hero-card">
      <div class="portfolio-masthead">
        <div>
          <h1 class="page-title">{t.byline}</h1>
          <div class="portfolio-contact">
            <a class="contact-chip" href={contacts[0].link}>
              {contacts[0].link.slice(7)}
            </a>
            <a class="contact-chip" href="https://github.com/LuticaCANARD">
              github.com/LuticaCANARD
            </a>
          </div>
        </div>
        <button
          class="button secondary portfolio-print"
          type="button"
          onclick={() => window.print()}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
            <rect x="6" y="14" width="12" height="8" rx="1" />
          </svg>
          {t.printPortfolio}
        </button>
      </div>
      <p class="page-lead">{t.intro}</p>

      <h2
        class="portfolio-subheading portfolio-stack-heading"
        id="portfolio-stack"
      >
        {t.technicalStack}
      </h2>
      <dl class="portfolio-stack">
        {#each technicalStack as group (group.label.ko)}
          <div class="portfolio-stack-row">
            <dt>{group.label[language]}</dt>
            <dd>
              <ul class="stack">
                {#each group.tools as tool (tool)}
                  <li>{tool}</li>
                {/each}
              </ul>
            </dd>
          </div>
        {/each}
      </dl>
    </header>

    <h2 class="portfolio-heading" id="portfolio-experience">{t.experience}</h2>
    <ul class="experience-list">
      {#each experience as entry (entry.organization)}
        <li class="career-entry">
          <div class="experience-heading">
            <h3>
              {#if entry.website}
                <a href={entry.website}>
                  {entry.organization}
                  <span class="inline-arrow" aria-hidden="true">↗</span>
                </a>
              {:else}
                {entry.organization}
              {/if}
            </h3>
            <span class="meta-pill">{entry.period[language]}</span>
          </div>
          <p class="experience-role">{entry.role[language]}</p>
          {#if entry.summary}
            <p class="experience-description">{entry.summary[language]}</p>
          {/if}
          {#if entry.projectGroups}
            {#each entry.projectGroups as group (group.heading.ko)}
              <h4 class="achievement-group-title">{group.heading[language]}</h4>
              {@render achievementList(group.achievements)}
            {/each}
          {:else}
            {@render achievementList(entry.projects)}
          {/if}
        </li>
      {/each}
    </ul>
  </section>

  <section class="portfolio-page" aria-labelledby="portfolio-activities">
    <h2 class="portfolio-heading" id="portfolio-activities">{t.activities}</h2>
    <ul class="experience-list">
      {#each activities as activity (activity.url)}
        <li class="activity-entry">
          <div class="experience-heading">
            <h3>
              <a href={activity.url}>
                {activity.name[language]}
                <span class="inline-arrow" aria-hidden="true">↗</span>
              </a>
            </h3>
            <span class="meta-pill">{activity.period[language]}</span>
          </div>
          <p class="experience-role">{activity.role[language]}</p>
          <p class="experience-description">{activity.description[language]}</p>
          {#if activity.highlights}
            {@render achievementList(activity.highlights)}
          {/if}
          {#if activity.sources}
            <div class="source-links">
              {#each activity.sources as source (source.url)}
                <a class="source-pill" href={source.url}>
                  {source.title[language]} <span aria-hidden="true">↗</span>
                </a>
              {/each}
            </div>
          {/if}
        </li>
      {/each}
    </ul>
  </section>

  <section class="portfolio-page" aria-labelledby="portfolio-projects">
    <h2 class="portfolio-heading" id="portfolio-projects">
      {t.portfolioProjects}
    </h2>
    <ul class="experience-list">
      {#each portfolioProjects as project (project.id)}
        <li class="project-entry">
          <div class="experience-heading">
            <h3>
              {#if project.repository}
                <a href={project.repository}>
                  {project.title[language]}
                  <span class="inline-arrow" aria-hidden="true">↗</span>
                </a>
              {:else}
                {project.title[language]}
              {/if}
            </h3>
            <span class="meta-pill">{project.stack.join(' · ')}</span>
          </div>
          <p class="experience-description">{project.description[language]}</p>
          {#if project.highlights}
            <ul class="experience-projects">
              {#each project.highlights as highlight (highlight.ko)}
                <li>{highlight[language]}</li>
              {/each}
            </ul>
          {/if}
        </li>
      {/each}
    </ul>

    <div class="portfolio-credentials">
      <div class="credential-card">
        <h2 class="portfolio-subheading">{t.education}</h2>
        <p class="experience-description">{t.majors}</p>
      </div>
      <div class="credential-card">
        <h2 class="portfolio-subheading">{t.qualifications}</h2>
        <ul class="experience-projects">
          {#each qualifications as qualification (qualification.date)}
            <li>
              {qualification.name[language]} · {qualification.issuer} ·
              <time datetime={qualification.date}>{qualification.date}</time>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
</article>
