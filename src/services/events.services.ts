import instance from "@/libs/axios/instance";
import endpoint from "./endpoint.constant";
import { IEventCreatePayload, IEventUpdatePayload } from "@/types/Event";

const eventServices = {
  getEvents: (params?: string) =>
    instance.get(params ? `${endpoint.EVENT}?${params}` : endpoint.EVENT),
  getEventById: (id: string) => instance.get(`${endpoint.EVENT}/${id}`),
  getEventBySlug: (slug: string) =>
    instance.get(`${endpoint.EVENT}/${slug}/slug`),
  addEvent: (payload: IEventCreatePayload) =>
    instance.post(endpoint.EVENT, payload),
  deleteEvent: (id: string) => instance.delete(`${endpoint.EVENT}/${id}`),
  updateEvent: (id: string, payload: IEventUpdatePayload) =>
    instance.put(`${endpoint.EVENT}/${id}`, payload),
  searchLocationByRegency: (name: string) =>
    instance.get(`${endpoint.REGION}-search?name=${name}`),
};

export default eventServices;
