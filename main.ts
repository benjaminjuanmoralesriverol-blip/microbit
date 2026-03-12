let Numero = 0
input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
    Numero += randint(1, 10)
})
