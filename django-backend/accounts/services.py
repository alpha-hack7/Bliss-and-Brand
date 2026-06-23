def deactivate_user(user):
    user.is_active = False
    user.save()