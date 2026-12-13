' Fenwick overtime. VBScript, the language Windows Script Host has run since the late 1990s.
' From this folder, on Windows: cscript //nologo overtime.vbs
' To play: change a date in IsDoubleTime, or a row in shifts.csv.

Option Explicit

Dim inputPath, outputPath, fso, shifts, text

If WScript.Arguments.Count > 0 Then
    inputPath = WScript.Arguments(0)
Else
    inputPath = "shifts.csv"
End If
If WScript.Arguments.Count > 1 Then
    outputPath = WScript.Arguments(1)
Else
    outputPath = "overtime.csv"
End If

Set fso = CreateObject("Scripting.FileSystemObject")
shifts = ReadShifts(fso, inputPath)
text = Calculate(shifts)

Dim out
Set out = fso.CreateTextFile(outputPath, True)
out.Write text
out.Close

Function ReadShifts(fso, path)
    Dim stream, lines(), n, line, parts
    n = 0
    Set stream = fso.OpenTextFile(path, 1)
    If Not stream.AtEndOfStream Then stream.ReadLine
    Do While Not stream.AtEndOfStream
        line = Trim(stream.ReadLine)
        If Len(line) > 0 Then
            parts = Split(line, ",")
            If n = 0 Then
                ReDim lines(0)
            Else
                ReDim Preserve lines(n)
            End If
            lines(n) = parts(0) & "|" & parts(1) & "|" & parts(2)
            n = n + 1
        End If
    Loop
    stream.Close
    If n = 0 Then
        ReadShifts = Array()
    Else
        ReadShifts = lines
    End If
End Function

Function Calculate(shifts)
    Dim people, i, bits, name, ymd, hours, monday, weeks, pair
    Dim names, weeksKeys, ni, wi, ord, dbl, overtime, body
    Set people = CreateObject("Scripting.Dictionary")

    For i = 0 To UBound(shifts)
        bits = Split(shifts(i), "|")
        name = bits(0)
        ymd = Split(bits(1), "/")
        hours = CDbl(bits(2))
        monday = CLng(MondayOf(CInt(ymd(2)), CInt(ymd(1)), CInt(ymd(0))))
        If Not people.Exists(name) Then
            Set people(name) = CreateObject("Scripting.Dictionary")
        End If
        Set weeks = people(name)
        If Not weeks.Exists(CStr(monday)) Then
            weeks(CStr(monday)) = Array(0, 0)
        End If
        pair = weeks(CStr(monday))
        hours = RoundQuarter(hours)
        If IsDoubleTime(CInt(ymd(2)), CInt(ymd(1)), CInt(ymd(0))) Then
            weeks(CStr(monday)) = Array(pair(0), pair(1) + hours)
        Else
            weeks(CStr(monday)) = Array(pair(0) + hours, pair(1))
        End If
    Next

    body = "name,week,hours,rate,pay" & vbCrLf
    names = Sorted(people.Keys, False)
    For ni = 0 To UBound(names)
        Set weeks = people(names(ni))
        weeksKeys = Sorted(weeks.Keys, True)
        For wi = 0 To UBound(weeksKeys)
            pair = weeks(weeksKeys(wi))
            ord = pair(0)
            dbl = pair(1)
            overtime = ord - 37.5
            If overtime > 0 Then
                body = body & Line(names(ni), CLng(weeksKeys(wi)), overtime, 1.5) & vbCrLf
            End If
            If dbl > 0 Then
                body = body & Line(names(ni), CLng(weeksKeys(wi)), dbl, 2) & vbCrLf
            End If
        Next
    Next
    Calculate = body
End Function

' Day, month, year as written in the file. Not CDate, which would trust the Windows locale.
Function MondayOf(y, m, d)
    Dim dt
    dt = DateSerial(y, m, d)
    MondayOf = DateAdd("d", 1 - Weekday(dt, vbMonday), dt)
End Function

Function IsDoubleTime(y, m, d)
    Dim dt
    dt = DateSerial(y, m, d)
    If Weekday(dt) = vbSunday Then
        IsDoubleTime = True
    ElseIf y = 2026 And m = 12 And (d = 25 Or d = 26) Then
        IsDoubleTime = True
    ElseIf y = 2027 And m = 1 And d = 1 Then
        IsDoubleTime = True
    Else
        IsDoubleTime = False
    End If
End Function

' Nearest quarter, halves away from zero. VBScript's Round goes to even, and payroll does not.
Function RoundQuarter(hours)
    Dim scaled, sign, whole, frac
    scaled = hours * 4
    If scaled < 0 Then sign = -1 Else sign = 1
    scaled = Abs(scaled)
    whole = Fix(scaled)
    frac = scaled - whole
    If frac >= 0.5 Then whole = whole + 1
    RoundQuarter = sign * whole / 4
End Function

' Keys are names (text, case-sensitive) or week serials (numbers).
Function Sorted(keys, numeric)
    Dim a(), i, j, tmp
    If Not IsArray(keys) Then
        Sorted = Array()
        Exit Function
    End If
    If UBound(keys) < 0 Then
        Sorted = Array()
        Exit Function
    End If
    ReDim a(UBound(keys))
    For i = 0 To UBound(keys)
        a(i) = keys(i)
    Next
    For i = 0 To UBound(a) - 1
        For j = i + 1 To UBound(a)
            If GoesAfter(a(i), a(j), numeric) Then
                tmp = a(i)
                a(i) = a(j)
                a(j) = tmp
            End If
        Next
    Next
    Sorted = a
End Function

Function GoesAfter(left, right, numeric)
    If numeric Then
        GoesAfter = (CLng(left) > CLng(right))
    Else
        GoesAfter = (StrComp(left, right, vbBinaryCompare) > 0)
    End If
End Function

Function Line(name, weekSerial, hours, rate)
    Dim pay
    pay = Round(hours * rate * 15, 2)
    Line = name & "," & FmtDate(CDate(weekSerial)) & "," & Plain(hours) & "," & Plain(rate) & "," & FormatPay(pay)
End Function

Function FmtDate(dt)
    FmtDate = Right("0" & Day(dt), 2) & "/" & Right("0" & Month(dt), 2) & "/" & Year(dt)
End Function

Function Plain(n)
    Plain = Replace(CStr(n), ",", ".")
End Function

Function FormatPay(amount)
    Dim s
    s = FormatNumber(amount, 2, -1, 0, 0)
    If InStr(s, ".") = 0 Then s = Replace(s, ",", ".")
    FormatPay = s
End Function
