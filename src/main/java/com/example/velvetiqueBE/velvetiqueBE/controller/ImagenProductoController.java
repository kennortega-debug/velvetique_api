package com.example.velvetiqueBE.velvetiqueBE.controller;

import com.example.velvetiqueBE.velvetiqueBE.Dtos.ImagenProductoDto;
import com.example.velvetiqueBE.velvetiqueBE.model.ImagenProducto;
import com.example.velvetiqueBE.velvetiqueBE.service.ImagenProductoService;
import com.example.velvetiqueBE.velvetiqueBE.service.ImgBBUploadService;
import com.example.velvetiqueBE.velvetiqueBE.service.ProductoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/imagenes-producto")
public class ImagenProductoController {

    private final ImagenProductoService imagenProductoService;
    private final ProductoService productoService;
    private final ImgBBUploadService imgBBUploadService;

    public ImagenProductoController(ImagenProductoService imagenProductoService, ProductoService productoService,\n            ImgBBUploadService imgBBUploadService) {
        this.imagenProductoService = imagenProductoService;
        this.productoService = productoService;
        this.imgBBUploadService = imgBBUploadService;
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> upload(@RequestPart("image") MultipartFile image) throws IOException {
        if (image.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Debes seleccionar una imagen.");
        }
        if (image.getContentType() == null || !image.getContentType().toLowerCase().startsWith("image/")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El archivo debe ser una imagen.");
        }
        if (image.getSize() > 10 * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "La imagen no puede superar los 10 MB.");
        }
        return Map.of("url", imgBBUploadService.upload(image.getBytes(), image.getOriginalFilename()));
    }

    @GetMapping
    public List<ImagenProductoDto> findAll() {
        return imagenProductoService.findAll().stream().map(this::toDto).toList();
    }

    @GetMapping("/{id}")
    public ImagenProductoDto findById(@PathVariable Long id) {
        return toDto(imagenProductoService.findById(id)
                .orElseThrow(() -> notFound("ImagenProducto", id)));
    }

    @PostMapping
    public ResponseEntity<ImagenProductoDto> create(@Valid @RequestBody ImagenProductoDto dto) {
        ImagenProducto imagen = toEntity(dto);
        imagen.setIdImagen(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(toDto(imagenProductoService.save(imagen)));
    }

    @PutMapping("/{id}")
    public ImagenProductoDto update(@PathVariable Long id, @Valid @RequestBody ImagenProductoDto dto) {
        if (imagenProductoService.findById(id).isEmpty()) {
            throw notFound("ImagenProducto", id);
        }
        ImagenProducto imagen = toEntity(dto);
        imagen.setIdImagen(id);
        return toDto(imagenProductoService.save(imagen));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (imagenProductoService.findById(id).isEmpty()) {
            throw notFound("ImagenProducto", id);
        }
        imagenProductoService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private ImagenProductoDto toDto(ImagenProducto imagen) {
        return new ImagenProductoDto(imagen.getIdImagen(), imagen.getProducto().getIdProducto(),
                imagen.getUrlImagen(), imagen.getEsPrincipal(), imagen.getOrden());
    }

    private ImagenProducto toEntity(ImagenProductoDto dto) {
        ImagenProducto imagen = new ImagenProducto();
        imagen.setProducto(productoService.findById(dto.idProducto())
                .orElseThrow(() -> notFound("Producto", dto.idProducto())));
        imagen.setUrlImagen(dto.urlImagen());
        imagen.setEsPrincipal(dto.esPrincipal());
        imagen.setOrden(dto.orden());
        return imagen;
    }

    private ResponseStatusException notFound(String entity, Long id) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, entity + " no encontrado: " + id);
    }
}
