<!DOCTYPE html>
<html>
<body>
    <h2>Hello {{ $user->name }},</h2>
    <p>You have been invited to join the platform.</p>
    <p>Your login email is: {{ $user->email }}</p>
    <p>Your temporary password is: <strong>{{ $password }}</strong></p>
    <p>Please log in and change your password.</p>
</body>
</html>