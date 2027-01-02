const pictures={
 insect:'かぶとむし のこぎりくわがた あぶらぜみ なみあげは おにやんま あきあかね とのさまばった おおかまきり せいようみつばち えんまこおろぎ',
 plant:'あさがお ひまわり ほうせんか へちま あじさい つばき こすもす ひがんばな いちょう しろつめくさ いね ちゅーりっぷ'
}
defineDrill('nature',()=>[...picturePairs(pictures.insect.split(' '),'むしの '),...picturePairs(pictures.plant.split(' '),'しょくぶつの ' )])
