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
    <div class="portfolio-masthead">
      <div>
        <h1 class="page-title">{t.byline}</h1>
        <div class="portfolio-contact">
          <a href={contacts[0].link}>{contacts[0].link.slice(7)}</a>
          <a href="https://github.com/LuticaCANARD">github.com/LuticaCANARD</a>
        </div>
      </div>
      <button
        class="button secondary portfolio-print"
        type="button"
        onclick={() => window.print()}
      >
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
        <dt>{group.label[language]}</dt>
        <dd>{group.tools.join(' · ')}</dd>
      {/each}
    </dl>

    <h2 class="portfolio-heading" id="portfolio-experience">{t.experience}</h2>
    <ul class="experience-list">
      {#each experience as entry (entry.organization)}
        <li class="career-entry">
          <div class="experience-heading">
            <h3>
              {#if entry.website}
                <a href={entry.website}>{entry.organization}</a>
              {:else}
                {entry.organization}
              {/if}
            </h3>
            <span>{entry.period[language]}</span>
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
            <h3><a href={activity.url}>{activity.name[language]}</a></h3>
            <span>{activity.period[language]}</span>
          </div>
          <p class="experience-role">{activity.role[language]}</p>
          <p class="experience-description">{activity.description[language]}</p>
          {#if activity.highlights}
            {@render achievementList(activity.highlights)}
          {/if}
          {#if activity.sources}
            <div class="source-links">
              {#each activity.sources as source (source.url)}
                <a href={source.url}>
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
        <li>
          <div class="experience-heading">
            <h3>
              {#if project.repository}
                <a href={project.repository}>{project.title[language]}</a>
              {:else}
                {project.title[language]}
              {/if}
            </h3>
            <span>{project.stack.join(' · ')}</span>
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
      <div>
        <h2 class="portfolio-subheading">{t.education}</h2>
        <p class="experience-description">{t.majors}</p>
      </div>
      <div>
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
