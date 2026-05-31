import api from "./api";

export const createTrip = async (tripData) => {
  const response = await api.post(
    "/trips",
    tripData
  );

  return response.data;
};

export const getTrips = async () => {
  const response = await api.get("/trips");

  return response.data;
};

export const getTrip = async (tripId) => {
  const response = await api.get(
    `/trips/${tripId}`
  );

  return response.data;
};

export const deleteTrip = async (
  tripId
) => {
  const response = await api.delete(
    `/trips/${tripId}`
  );

  return response.data;
};

export const generateItinerary =
  async (tripId) => {
    const response = await api.post(
      `/trips/${tripId}/generate`
    );

    return response.data;
  };

export const updateActivity =
  async (
    tripId,
    dayNumber,
    payload
  ) => {
    const response = await api.patch(
      `/trips/${tripId}/itinerary/days/${dayNumber}/activities`,
      payload
    );

    return response.data;
  };

export const regenerateDay =
  async (
    tripId,
    dayNumber,
    instruction
  ) => {
    const response = await api.post(
      `/trips/${tripId}/itinerary/days/${dayNumber}/regenerate`,
      {
        instruction,
      }
    );

    return response.data;
  };