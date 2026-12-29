// Optional development tool. From the repository root, run with sharp installed.
import {mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import sharp from 'sharp'
import {sculpture, material, matrix, software, poses, sizes} from '../site/forms.mjs'

const groups=['api','data','text','docs','media']
const render=software(1500,1500,material())
await mkdir('site/forms',{recursive:true})
for(const [i,group] of groups.entries()){
  const pixels=render(sculpture(i),matrix(...poses[i]),sizes[i])
  const image=sharp(Buffer.from(pixels),{raw:{width:1500,height:1500,channels:4}})
  await image.resize(i===0?920:320).webp({quality:92,effort:6})
    .toFile(join('site/forms',group+'.webp'))
}
