<%@ Language=VBScript %>
<%
Option Explicit
' Morning reorder. Classic ASP, VBScript, as IIS has spoken it since the 1990s.
' The page and bins.csv sit in the same folder. IIS serves the page.
' To play: change a minimum in bins.csv and reload.

Response.ContentType = "text/plain"

Dim fso, stream, line, parts, onHand, minimum
Dim bins(), count, i, j, tmp, codeI, codeJ

Set fso = Server.CreateObject("Scripting.FileSystemObject")
Set stream = fso.OpenTextFile(Server.MapPath("bins.csv"), 1)

' Header.
stream.ReadLine
count = 0

Do While Not stream.AtEndOfStream
    line = Trim(stream.ReadLine)
    If Len(line) > 0 Then
        parts = Split(line, ",")
        onHand = parts(2)
        minimum = parts(3)
        ' Both sides are strings from Split. "3" < "10" is false.
        If onHand < minimum Then
            ReDim Preserve bins(count)
            bins(count) = parts(0) & "," & parts(1) & "," & (minimum - onHand)
            count = count + 1
        End If
    End If
Loop
stream.Close

' vbTextCompare: case does not count. B1 and b1 are the same code to the sort.
For i = 0 To count - 2
    For j = i + 1 To count - 1
        codeI = Left(bins(i), InStr(bins(i), ",") - 1)
        codeJ = Left(bins(j), InStr(bins(j), ",") - 1)
        If StrComp(codeI, codeJ, vbTextCompare) > 0 Then
            tmp = bins(i)
            bins(i) = bins(j)
            bins(j) = tmp
        End If
    Next
Next

Response.Write "bin,item,shortfall" & vbCrLf
For i = 0 To count - 1
    Response.Write bins(i) & vbCrLf
Next
%>
