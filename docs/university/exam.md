
<style>
  .md-typeset h1 {
    display: none;
  }
  article.md-content__inner{
    position: relative !important;
  }
</style>

<h1>Exam</h1>

<div id="root"></div>

<script src="https://unpkg.com/react@17/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></script>
<script src="js/main.js"></script>

<script>
  const id = document.querySelector('#root')
  let run = 0;

  if(window.renderQuizData){
  while(!run){
      window.renderQuizData()
      if(id){
        run = 1
      }
    }
  }
</script>
