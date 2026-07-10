music.setBuiltInSpeakerEnabled(true)
basic.showLeds(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    `)
basic.forever(function on_forever() {
    while (input.buttonIsPressed(Button.A)) {
        music.ringTone(988)
    }
    music.stopAllSounds()
})
basic.forever(function on_forever2() {
    while (input.buttonIsPressed(Button.B)) {
        basic.showArrow(ArrowNames.North)
    }
})
