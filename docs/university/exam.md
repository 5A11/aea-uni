<div id="root"></div>

<script src="https://unpkg.com/react@17/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></script>
<script src="js/main.js"></script>

<script>
  const id = document.querySelector('#root')
  let count = 0;

  if(window.renderQuizData){
  while(!count){
      window.renderQuizData()
      if(id){
        count = 1
      }
    }
  }
</script>