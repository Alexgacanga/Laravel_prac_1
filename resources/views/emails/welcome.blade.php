<x-mail::message>
# Hello {{ $name }}!

Welcome to our application. We are thrilled to have you here. 
Feel free to look around and test out the searchable data tables!

<x-mail::button :url="config('app.url')">
Visit Dashboard
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>