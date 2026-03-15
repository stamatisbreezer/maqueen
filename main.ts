radio.onReceivedValue(function (name, value) {
    if (name == "Empros") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CW, value)
        basic.pause(200)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else if (name == "Piso") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CCW, value)
        basic.pause(200)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else if (name == "Aristera") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CCW, value)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CW, value)
        basic.pause(100)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else if (name == "Dexia") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CCW, value)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CW, value)
        basic.pause(100)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else if (name == "Stamata") {
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else if (name == "TREXA") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CW, 500)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CCW, 500)
    } else if (name == "GYRNA") {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CCW, 255)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CW, 255)
        basic.pause(400)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    }
})
radio.setGroup(18)
maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOn)
maqueen.writeLED(maqueen.LED.LEDRight, maqueen.LEDswitch.turnOn)
basic.showLeds(`
    . # # # .
    . # . . .
    . # # . .
    . # . . .
    . # # # .
    `)
maqueen.servoRun(maqueen.Servos.S1, 200)
