from django.shortcuts import render

# Create your views here.
text = request.POST.get("text")
lang = request.POST.get("lang")

translated = GoogleTranslator(source='auto', target=lang).translate(text)

return render(request, "result.html", {
    "original": text,
    "translated": translated
})

return render(request, "home.html")

