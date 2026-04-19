  let score= JSON.parse(localStorage.getItem('score'));

       if(score===null){
        score={
            win:0,
            lose:0,
            tie:0,
    
        }
       }

      
      
       function play(playMove){ /* compare player move to computer move*/ 
       let cMove=rps();
       if(playMove==='paper'){

       if(cMove==='rock' ){
        result='you win';}

        else if(cMove==='paper'){
            result='draw';}

        else{
            result='you lose';
        }}

        else if(playMove==='rock'){

            if(cMove==='rock' ){
        result='draw';}

        else if(cMove==='paper'){
            result='you lose';}

        else{

            result='you win';
        }
        }
        else{

            if(cMove==='rock' ){
        result='you lose';}

        else if(cMove==='paper'){
            result='you win';}
        else{
            result='draw';
        }
    }

     if(result==='you win'){
                score.win++;
            }
        else if(result==='you lose'){
            score.lose++;
        }
        else{
            score.tie++;
        }

        localStorage.setItem('score',JSON.stringify(score));

         update();

          document.querySelector('.out').innerHTML= 
        ` ${result}`;
        
        document.querySelector('.yuMove').innerHTML= 
        ` your <img src="assets/${playMove}-emoji.png" class="image"> 
         <img src="assets/${cMove}-emoji.png" class="image"> computer `;
       update();
        
    }
     
     function update() {
        document.querySelector('.js').innerHTML= 
        `wins:${score.win}
        lose:${score.lose}
        tie:${score.tie}`;}
       

  
    function rps(){

      const num=Math.random();
    if(num>0 && num<0.33){
    return 'rock';
    }
    
    else if(num>0.33 && num<0.66){
    return 'paper';}
    
    else {
       return 'scissor';
    }   
    }