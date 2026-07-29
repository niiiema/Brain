export const reconstruction = {

  id:"reconstruction",

  name:"Station de reconstruction",

  function:
    "Reconstruit les images CT à partir des projections.",

  algorithms:[
    "FBP",
    "SAFIRE",
    "ADMIRE"
  ],

  outputs:[
    "Axial",
    "Coronal",
    "Sagittal",
    "3D"
  ]

};