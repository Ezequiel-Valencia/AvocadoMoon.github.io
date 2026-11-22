<script lang="ts">
  import { currentHobbies, pastHobbies } from './activites';
  import Tabs from '../../common/tabs.svelte';
  import './tabs.scss';

  type Era = 'current' | 'past';

  let era: Era = $state('current');
  let activeIndex = $state(0);

  let hobbies = $derived(era === 'current' ? currentHobbies : pastHobbies);
  let icons = $derived(hobbies.map((h) => ['material-symbols-outlined', h.icon]));

  function travelTo(target: Era) {
    if (target === era) return;
    era = target;
    // Stay on the same kind of category in the new era when it exists
    const name = (target === 'current' ? pastHobbies : currentHobbies)[activeIndex]?.category;
    const match = hobbies.findIndex((h) => h.category === name);
    activeIndex = match === -1 ? 0 : match;
  }
</script>

<svelte:head>
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
  />
</svelte:head>

<section id="hobbies" class:past={era === 'past'}>
  <h2 id="hob-title">Hobbies</h2>

  <h3 class="era-name">{era === 'current' ? 'Current Hobbies' : 'Past Hobbies'}</h3>
  {#if era === 'past'}
    <p class="pause-note">
      These hobbies are currently on pause. I may pick any of them back up at any point, whenever
      another hobby winds down and I have enough time to give them.
    </p>
  {/if}

  <!-- Past on the left, current on the right, flanking the category tabs -->
  <div id="tab-row" role="group" aria-label="Switch between past and current hobbies">
    <button
      class="time-button"
      class:active={era === 'past'}
      aria-pressed={era === 'past'}
      title="Past hobbies"
      onclick={() => travelTo('past')}
    >
      <span class="material-symbols-outlined time-icon" aria-hidden="true">history</span>
      <span class="time-label">Past</span>
    </button>
    <div class="era-tabs">
      <Tabs
        iterable={hobbies}
        bind:activeIndex
        getTabNameFunction={(e) => {
          return e.category;
        }}
        {icons}
      ></Tabs>
    </div>
    <button
      class="time-button"
      class:active={era === 'current'}
      aria-pressed={era === 'current'}
      title="Current hobbies"
      onclick={() => travelTo('current')}
    >
      <span class="material-symbols-outlined time-icon" aria-hidden="true">update</span>
      <span class="time-label">Current</span>
    </button>
  </div>

  <h3 class="category-name">{hobbies[activeIndex].category}</h3>
  {#each hobbies as hob, index (hob.category)}
    {#if activeIndex == index}
      <div id={hob.category} class="category">
        {#each hob.activity as activity (activity.name)}
          <article id={activity.name} class="activity">
            <div class="activity-text">
              <h4>{activity.name}</h4>
              <p id="{activity.name}-description" class="description">
                {activity.description}
              </p>
            </div>
            <img
              src={activity.image}
              alt={activity.name}
              class="activity-image"
              id="{activity.name}-image"
              loading="lazy"
            />
          </article>
        {/each}
      </div>
    {/if}
  {/each}
</section>

<style lang="scss">
  #hobbies {
    height: auto;
    width: 100%;
    position: relative;
    z-index: 2;
    padding-bottom: 5%;
  }

  #hob-title {
    margin: auto;
    text-align: center;
    color: white;
    font-family: 'Times New Roman', Times, serif;
    font-size: xx-large;
    font-style: italic;
    text-decoration: underline;
  }

  #tab-row {
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin: 0 auto;
    padding: 0 16px;
  }

  .era-tabs {
    min-width: 0;
  }

  .time-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem 1rem;
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 999px;
    background: transparent;
    color: rgba(255, 255, 255, 0.6);
    cursor: pointer;
    transition:
      color 0.3s,
      background-color 0.3s,
      border-color 0.3s;
  }

  .time-button:hover,
  .time-button:focus-visible {
    color: white;
    border-color: white;
  }

  .time-button.active {
    color: white;
    border-color: white;
    background-color: rgba(255, 255, 255, 0.15);
  }

  .time-icon {
    font-size: 2.5rem;
  }

  .time-label {
    font-size: small;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .era-name {
    text-align: center;
    color: white;
    font-family: 'Times New Roman', Times, serif;
    font-size: x-large;
    font-style: italic;
    margin: 1.5rem 0 1rem;
  }

  .pause-note {
    max-width: 700px;
    width: 90%;
    margin: 0 auto 1.5rem;
    padding: 0.75rem 1rem;
    border-left: 3px solid rgba(255, 214, 150, 0.8);
    background-color: rgba(0, 0, 0, 0.15);
    color: white;
    font-style: italic;
    line-height: 1.5;
  }

  // Past hobbies look like old photographs
  .past .activity-image {
    filter: sepia(0.7) contrast(0.95);
  }

  .category-name {
    text-align: center;
    color: white;
    font-size: large;
    margin-top: 1rem;
  }

  .category {
    margin: 2rem auto 10%;
    border: 1px solid white;
    max-width: 1000px;
    width: 90%;
  }

  .activity {
    display: flex;
    align-items: flex-start;
    gap: 1.5rem;
    padding: 1.5rem;
    color: white;
  }

  .activity + .activity {
    border-top: 1px solid rgba(255, 255, 255, 0.3);
  }

  .activity-text {
    flex: 1;
  }

  h4 {
    font-size: x-large;
    margin: 0 0 0.5rem;
  }

  .description {
    font-size: large;
    line-height: 1.5;
    color: white;
    margin: 0;
  }

  .activity-image {
    width: 150px;
    height: 200px;
    object-fit: cover;
    border-radius: 6px;
    flex-shrink: 0;
  }

  @media (max-width: 600px) {
    #tab-row {
      gap: 0.25rem;
      padding: 0 4px;
    }

    .time-button {
      padding: 0.35rem;
    }

    .time-icon {
      font-size: 1.75rem;
    }

    .time-label {
      display: none;
    }

    .activity {
      flex-direction: column-reverse;
      align-items: center;
      text-align: center;
    }

    .activity-image {
      width: 100%;
      max-width: 300px;
      height: 220px;
    }
  }
</style>
