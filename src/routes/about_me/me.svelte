<div id="intro">
  <h1 id="about-me">About Me</h1>

  <img
    id="squircle"
    src="/about_me/stairs-candid.jpg"
    alt="Ezequiel leaning over a staircase railing"
  />

  <article>
    <div id="description">
      <p id="description-text">
        I'm a Cybersecurity graduate from UConn, class of 2023, currently working as a software engineer
        at Mitsubishi Power Aero. I apply my knowledge to different fields of computer science, such as data science, 
        IT, full stack development, AI systems,
        and of course cybersecurity. Although computer science helps me feel a sense of Ikigai, work
        is not life, so I try to spend my free time exploring life to its fullest.
      </p>
    </div>
  </article>
</div>

<style lang="scss">
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300&family=Merriweather:wght@300&display=swap');

  #intro {
    height: auto;
    min-height: 100vh;
    width: 100%;
    text-align: center;
    overflow: visible;
    position: relative;
    z-index: 10;
  }

  #squircle {
    display: block;
    width: min(40vh, 80vw);
    aspect-ratio: 1/1;
    border-radius: 5%;
    margin: auto;
    object-fit: cover;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }

  #description {
    position: relative;
    width: 100%;
  }

  #about-me {
    margin: 0;
    padding: 2%;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem, 10vh, 7rem);
    font-weight: 100;
    text-align: center;
    color: white;
  }

  #description-text {
    padding: 5% 5% 2%;
    margin: auto;
    max-width: 900px;
    color: white;
    line-height: 1.5;
    font-size: clamp(1.1rem, 2.5vw, 1.5rem);
  }
</style>
