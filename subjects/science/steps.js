Object.assign(coursePaths,{
 nature:bySkill(['むしを えらぶ','しょくぶつを えらぶ','ふたつ さがす','なまえを よむ'],q=>q.row?2:q.kind==='text'?3:q.group.startsWith('むし')?0:1,[2,3,4,4]),
 forces:concepts,water:concepts,weather:concepts,organs:concepts,moon:concepts
})
