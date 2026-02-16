import React from 'react';

function Content() {
  const contentStyle = {
    maxWidth: '800px',
    margin: '3rem auto',
    padding: '3rem',
    lineHeight: '2',
    fontSize: '1.15rem',
    backgroundColor: '#FFF8E7',
    border: '3px solid #8B4513',
    borderRadius: '10px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    fontFamily: "'Georgia', 'Times New Roman', serif"
  };

  const paragraphStyle = {
    marginBottom: '2rem',
    textAlign: 'justify',
    textIndent: '2rem',
    color: '#2C1810'
  };

  const dropCapStyle = {
    float: 'left',
    fontSize: '4rem',
    lineHeight: '3rem',
    paddingRight: '8px',
    fontWeight: 'bold',
    color: '#8B4513'
  };

  return (
    <main style={contentStyle}>
      <p style={paragraphStyle}>
        <span style={dropCapStyle}>O</span>nce upon a time, a girl named Goldilocks was walking in the forest and came across a house. 
        She was curious about the house and walked right on in, invading the family's privacy. Luckily 
        for her at the time, the family was out. The house was owned by a family of three bears who were 
        currently absent from their home. The parent bears made some porridge to eat and had decided to 
        go on a walk with Baby Bear while it would cool down.
      </p>
      <p style={paragraphStyle}>
        Goldilocks quickly made herself at home. She saw the three bowls of porridge, and ate both Papa 
        and Mama bear's porridge. Both of theirs were not the right temperature, so she didn't eat it. 
        However, when she tried Baby Bear's porridge, it was perfect, which made her eat it all. She saw 
        all of their chairs in the living room and tried them all out. Papa and Mama Bear's chairs were 
        too big, but Baby Bear's was perfect, however she broke it into pieces when she sat down. She felt 
        tired and tried out all of the beds like she did previously, and only Baby Bear's was perfect. 
        She fell right asleep.
      </p>
      <p style={paragraphStyle}>
        Once the bears came home, they noticed their missing porridge from the bowls, and the broken chairs, 
        and all screamed out! They went upstairs and saw Goldilocks sleeping there and startled her awake! 
        She woke up and screamed and ran downstairs and out away from the bears. She learned to never break 
        into someone else's house again.
      </p>
    </main>
  );
}

export default Content;