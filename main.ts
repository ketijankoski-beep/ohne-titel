// micro:bit Sound Demo – alle Sounds in einem Programm
// von ChatGPT :)

let note = 262

input.onButtonPressed(Button.A, function () {
    basic.showString("TONES")
    for (let i = 0; i < 8; i++) {
        note = 262 * Math.pow(2, i / 12)
        music.playTone(note, music.beat(BeatFraction.Quarter))
        basic.pause(100)
    }
})

input.onButtonPressed(Button.B, function () {
    basic.showString("MELODY")
    music.playMelody("C D E F G A B C5 ", 120)
    basic.pause(200)
    music.playMelody("C5 B A G F E D C ", 120)
})

input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("SFX")
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.happy), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.sad), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.hello), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.mysterious), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.spring), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.slide), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.giggle), SoundExpressionPlayMode.UntilDone)
    music.playSoundEffect(music.builtinSoundEffect(soundExpression.yawn), SoundExpressionPlayMode.UntilDone)
})

input.onGesture(Gesture.Shake, function () {
    basic.showString("RANDOM")
    for (let i = 0; i < 10; i++) {
        let randomTone = Math.randomRange(131, 988)
        music.playTone(randomTone, music.beat(BeatFraction.Sixteenth))
        basic.pause(Math.randomRange(50, 300))
    }
})

basic.forever(function () {
    led.plotBarGraph(
        input.soundLevel(),
        255
    )
})
