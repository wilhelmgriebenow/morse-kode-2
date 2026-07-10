music.set_built_in_speaker_enabled(True)
basic.show_leds("""
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    """)

def on_forever():
    while input.button_is_pressed(Button.A):
        music.ring_tone(988)
    music.stop_all_sounds()
basic.forever(on_forever)

def on_forever2():
    while input.button_is_pressed(Button.B):
        basic.show_arrow(ArrowNames.NORTH)
basic.forever(on_forever2)
