from repositories import stays


def get_accommodations():
    return {"data": stays.get_accommodations()}


def get_bus_stops():
    return {"data": stays.get_bus_stops()}


def get_tourist_attractions():
    return {"data": stays.get_tourist_attractions()}


def get_experiential_attractions():
    return {"data": stays.get_experiential_attractions()}


def get_tourist_information_centers():
    return {"data": stays.get_tourist_information_centers()}
