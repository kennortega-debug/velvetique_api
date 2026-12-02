package com.example.velvetiqueBE.velvetiqueBE.service;

import com.fasterxml.jackson.databind.JsonNode;
import java.io.IOException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class ImgBBUploadService {

    private final String apiKey;
    private final RestClient restClient = RestClient.create();

    public ImgBBUploadService(@Value("${app.imgbb.api-key:}") String apiKey) {
        this.apiKey = apiKey;
    }

    public String upload(byte[] bytes, String filename) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "La carga de imágenes no está configurada en el servidor.");
        }

        ByteArrayResource fileResource = new ByteArrayResource(bytes) {
            @Override
            public String getFilename() {
                return filename == null || filename.isBlank() ? "producto" : filename;
            }
        };

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("image", fileResource);

        try {
            JsonNode response = restClient.post()
                    .uri("https://api.imgbb.com/1/upload?key={key}", apiKey)
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(body)
                    .retrieve()
                    .body(JsonNode.class);

            String imageUrl = response == null ? "" : response.path("data").path("url").asText("");
            if (response == null || !response.path("success").asBoolean(false) || imageUrl.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        "ImgBB no pudo completar la carga de la imagen.");
            }
            return imageUrl;
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (Exception exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "No fue posible conectar con ImgBB para subir la imagen.", exception);
        }
    }
}
