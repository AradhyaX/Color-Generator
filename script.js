 const colorsContainers = document.querySelector('.colors-contianer')
 const spawnButton = document.querySelector('#spawn-button')

let colorBlocks = ['a','b','c','d']

function spawn(){
  console.log('spawn')

  colorBlocks.forEach(colorBlocks =>{
  const divElement = document.createElement('div')
  divElement.textContent = colorBlocks
  colorsContainers.append(divElement)
  })
}




 spawnButton.addEventListener('click',spawn)
 document.addEventListener('keydown',spawn)