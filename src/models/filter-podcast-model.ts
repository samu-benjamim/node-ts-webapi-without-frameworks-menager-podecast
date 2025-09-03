import { PodcastModel } from "./podecast-models";

export interface FilterPodCastModel {
    statusCode: number;
    body: PodcastModel[]
}