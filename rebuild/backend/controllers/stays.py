from controllers.errors import handle_service_error
from services import stays


def get_accommodations():
    return handle_service_error(stays.get_accommodations)


def get_bus_stops():
    return handle_service_error(stays.get_bus_stops)


def get_tourist_attractions():
    return handle_service_error(stays.get_tourist_attractions)


def get_experiential_attractions():
    return handle_service_error(stays.get_experiential_attractions)


def get_tourist_information_centers():
    return handle_service_error(stays.get_tourist_information_centers)
